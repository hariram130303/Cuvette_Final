const Order = require('../models/Order');
const MenuItem = require('../models/MenuItem');
const Chef = require('../models/Chef');
const assignChef = require('../utils/assignChef');
const generateOrderId = require('../utils/generateOrderId');

// POST /api/orders
exports.createOrder = async (req, res) => {
  try {
    const { orderType, tableNumber, items, customer } = req.body;

    // validate items
    const populatedItems = await Promise.all(items.map(async it => {
      const menu = await MenuItem.findById(it.menuItem);
      if (!menu) throw new Error(`Menu item not found ${it.menuItem}`);
      if (menu.stock < it.quantity) throw new Error(`Insufficient stock for ${menu.name}`);
      return {
        menuItem: menu._id,
        name: menu.name,
        price: menu.price,
        quantity: it.quantity
      };
    }));

    // compute total price & total prep time
    const totalPrice = populatedItems.reduce((s, i) => s + i.price * i.quantity, 0);
    const totalPrepMinutes = populatedItems.reduce((s, i) => s + (i.quantity * (i.price ? 0 : 0)), 0);
    // For simplicity use max averagePreparationTime as processing time
    const maxPrep = await Promise.all(populatedItems.map(async i => {
      const m = await MenuItem.findById(i.menuItem);
      return m.averagePreparationTime * i.quantity;
    }));
    const processingMinutes = Math.max(...maxPrep, 1);

    const orderId = generateOrderId();
    const chefObj = await assignChef();
    let chefId = null;

    if (chefObj) {
      chefId = chefObj._id;
      // increment chef ordersAssigned
      await Chef.findByIdAndUpdate(chefId, { $inc: { ordersAssigned: 1 } });
    }

    const processingEndsAt = new Date(Date.now() + processingMinutes * 60 * 1000);

    const order = new Order({
      orderId,
      orderType,
      tableNumber,
      items: populatedItems,
      customer,
      chef: chefId,
      processingEndsAt,
      processingTimeLeftSeconds: processingMinutes * 60,
      totalPrice
    });

    await order.save();

    // decrement stock
    await Promise.all(populatedItems.map(async i => {
      await MenuItem.findByIdAndUpdate(i.menuItem, { $inc: { stock: -i.quantity } });
    }));

    res.status(201).json(order);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: err.message });
  }
};

// GET /api/orders
exports.getOrders = async (req, res) => {
  try {
    const { type, timeframe } = req.query;
    const query = {};
    if (type) query.orderType = type;
    if (timeframe) {
      const now = new Date();
      let start;
      if (timeframe === 'daily') start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      else if (timeframe === 'weekly') {
        const day = now.getDay();
        start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - day);
      } else if (timeframe === 'monthly') start = new Date(now.getFullYear(), now.getMonth(), 1);
      if (start) query.createdAt = { $gte: start };
    }
    const orders = await Order.find(query).populate('chef').sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/orders/:id/status
exports.updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(id, { status }, { new: true });
    res.json(order);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
