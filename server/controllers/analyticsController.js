const Order = require('../models/Order');
const Chef = require('../models/Chef');

exports.getDashboardStats = async (req, res) => {
  const totalOrders = await Order.countDocuments();
  const revenueAgg = await Order.aggregate([{ $group: { _id: null, total: { $sum: "$totalPrice" } } }]);
  const totalRevenue = revenueAgg[0]?.total || 0;
  const totalClients = await Order.distinct("customer.phone");
  const totalChefs = await Chef.countDocuments();
  const served = await Order.countDocuments({ status: 'Served' });
  const dineIn = await Order.countDocuments({ orderType: 'Dine In' });
  const takeaway = await Order.countDocuments({ orderType: 'Takeaway' });

  res.json({
    totalOrders,
    totalRevenue,
    totalClients: totalClients.length,
    totalChefs,
    served,
    dineIn,
    takeaway
  });
};
