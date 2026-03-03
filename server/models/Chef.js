const mongoose = require('mongoose');

const ChefSchema = new mongoose.Schema({
  name: { type: String, required: true },
  ordersAssigned: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Chef', ChefSchema);
