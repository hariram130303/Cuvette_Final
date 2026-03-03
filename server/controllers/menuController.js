const MenuItem = require('../models/MenuItem');

exports.getMenu = async (req, res) => {
  const { category, page=1, limit=20 } = req.query;
  const q = category ? { category } : {};
  const items = await MenuItem.find(q).skip((page-1)*limit).limit(Number(limit));
  res.json(items);
};

exports.createMenuItem = async (req, res) => {
  const item = new MenuItem(req.body);
  await item.save();
  res.status(201).json(item);
};

exports.updateMenuItem = async (req, res) => {
  const item = await MenuItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(item);
};

exports.deleteMenuItem = async (req, res) => {
  await MenuItem.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
};
