const express = require('express');
const router = express.Router();
const chefController = require('../controllers/chefController');

router.get('/', chefController.getChefs);
router.post('/', chefController.createChef);
router.put('/:id', chefController.updateChef);
router.delete('/:id', chefController.deleteChef);
router.put('/reset/all', chefController.resetChefs);
router.get('/least-loaded', chefController.getLeastLoadedChef);

module.exports = router;
