const express = require('express');
const router = express.Router();
const menuController = require('../controllers/menuController'); // ✅ Add this line

router.get('/', menuController.getMenu);
router.post('/', menuController.createMenuItem);
router.put('/:id', menuController.updateMenuItem);
router.delete('/:id', menuController.deleteMenuItem);

module.exports = router;
