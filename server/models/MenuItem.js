const mongoose = require('mongoose');

const MenuItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  price: { type: Number, required: true },
  averagePreparationTime: { type: Number, default: 5 }, // minutes
  category: { type: String, required: true },
  stock: { type: Number, default: 9999 }
}, { timestamps: true });

module.exports = mongoose.model('MenuItem', MenuItemSchema);
