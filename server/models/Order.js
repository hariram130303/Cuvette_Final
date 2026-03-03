const mongoose = require('mongoose');

const OrderItemSchema = new mongoose.Schema({
  menuItem: { type: mongoose.Schema.Types.ObjectId, ref: 'MenuItem', required: true },
  name: String,
  price: Number,
  quantity: { type: Number, required: true }
}, { _id: false });

const OrderSchema = new mongoose.Schema({
  orderId: { type: String, required: true, unique: true },
  orderType: { type: String, enum: ['Dine In', 'Takeaway'], required: true },
  tableNumber: Number,
  items: [OrderItemSchema],
  customer: {
    name: String,
    phone: String,
    address: String,
    members: Number
  },
  chef: { type: mongoose.Schema.Types.ObjectId, ref: 'Chef' },
  status: { type: String, enum: ['Processing','Done','Served','Not Picked Up'], default: 'Processing' },
  processingEndsAt: Date,
  processingTimeLeftSeconds: Number,
  totalPrice: Number
}, { timestamps: true });

module.exports = mongoose.model('Order', OrderSchema);
