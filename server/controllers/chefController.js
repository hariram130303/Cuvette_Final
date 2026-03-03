const Chef = require('../models/Chef');

/**
 * @desc    Get all chefs with their current order load
 * @route   GET /api/chefs
 * @access  Public
 */
exports.getChefs = async (req, res) => {
  try {
    const chefs = await Chef.find().sort({ name: 1 });
    res.json(chefs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * @desc    Add a new chef
 * @route   POST /api/chefs
 * @access  Public (no auth required per SRD)
 */
exports.createChef = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ message: 'Chef name is required' });

    const exists = await Chef.findOne({ name });
    if (exists) return res.status(400).json({ message: 'Chef already exists' });

    const chef = new Chef({ name, ordersAssigned: 0 });
    await chef.save();

    res.status(201).json(chef);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * @desc    Update a chef (e.g., reset or adjust order count)
 * @route   PUT /api/chefs/:id
 */
exports.updateChef = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, ordersAssigned } = req.body;

    const chef = await Chef.findById(id);
    if (!chef) return res.status(404).json({ message: 'Chef not found' });

    if (name) chef.name = name;
    if (ordersAssigned !== undefined) chef.ordersAssigned = ordersAssigned;

    await chef.save();
    res.json(chef);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * @desc    Delete a chef
 * @route   DELETE /api/chefs/:id
 */
exports.deleteChef = async (req, res) => {
  try {
    const { id } = req.params;
    const chef = await Chef.findById(id);
    if (!chef) return res.status(404).json({ message: 'Chef not found' });

    await chef.deleteOne();
    res.json({ message: 'Chef deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * @desc    Reset all chefs’ order counts to zero
 * @route   PUT /api/chefs/reset
 */
exports.resetChefs = async (req, res) => {
  try {
    await Chef.updateMany({}, { $set: { ordersAssigned: 0 } });
    res.json({ message: 'All chefs reset to 0 orders assigned' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * @desc    Get least-loaded chef (helper route for testing assignment)
 * @route   GET /api/chefs/least-loaded
 */
exports.getLeastLoadedChef = async (req, res) => {
  try {
    const chefs = await Chef.find();
    if (chefs.length === 0) return res.status(404).json({ message: 'No chefs found' });

    chefs.sort((a, b) => a.ordersAssigned - b.ordersAssigned);
    const minLoad = chefs[0].ordersAssigned;
    const eligible = chefs.filter(c => c.ordersAssigned === minLoad);
    const chosen = eligible[Math.floor(Math.random() * eligible.length)];

    res.json({
      chosen,
      allChefs: chefs
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
