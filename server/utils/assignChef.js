// choose chef with least ordersAssigned; if tie => random among ties
const Chef = require('../models/Chef');

async function assignChef() {
  const chefs = await Chef.find().lean();
  if (!chefs || chefs.length === 0) return null;
  chefs.sort((a, b) => a.ordersAssigned - b.ordersAssigned);
  const min = chefs[0].ordersAssigned;
  const eligible = chefs.filter(c => c.ordersAssigned === min);
  const chosen = eligible[Math.floor(Math.random() * eligible.length)];
  // increment count (atomic in controller)
  return chosen;
}

module.exports = assignChef;
