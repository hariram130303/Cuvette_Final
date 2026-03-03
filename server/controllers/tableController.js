const Table = require('../models/Table');

// Get tables
exports.getTables = async (req, res) => {
  const tables = await Table.find().sort({ tableNumber: 1 });
  res.json(tables);
};

// Create table
exports.createTable = async (req, res) => {
  let { size, customName } = req.body;
  // find max tableNumber
  const max = await Table.findOne().sort({ tableNumber: -1 });
  const nextNumber = max ? max.tableNumber + 1 : 1;
  const table = new Table({ tableNumber: nextNumber, size, customName });
  await table.save();
  res.status(201).json(table);
};

// Delete table (cannot delete reserved)
// After deletion, reassign sequential numbers
exports.deleteTable = async (req, res) => {
  const { id } = req.params;
  const table = await Table.findById(id);
  if (!table) return res.status(404).json({ message: 'Table not found' });
  if (table.reserved) return res.status(400).json({ message: 'Reserved tables cannot be deleted' });
  await table.remove();
  // resequence table numbers
  const tables = await Table.find().sort({ tableNumber: 1 });
  for (let i = 0; i < tables.length; i++) {
    const t = tables[i];
    t.tableNumber = i + 1;
    await t.save();
  }
  res.json({ message: 'Deleted and resequenced' });
};

// Toggle reserved
exports.updateTable = async (req, res) => {
  const { id } = req.params;
  const updates = req.body;
  const table = await Table.findByIdAndUpdate(id, updates, { new: true });
  res.json(table);
};
