const mongoose = require('mongoose');

const TableSchema = new mongoose.Schema({
  tableNumber: { type: Number, required: true, unique: true },
  size: { type: Number, enum: [2,4,6,8], default: 2 },
  reserved: { type: Boolean, default: false },
  customName: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Table', TableSchema);
