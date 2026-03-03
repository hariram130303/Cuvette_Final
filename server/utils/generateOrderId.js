const shortid = require('shortid');
module.exports = function generateOrderId() {
  return `ORD-${shortid.generate().toUpperCase()}`;
};
