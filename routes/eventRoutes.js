const router = require('express').Router();
const controller = require('../controllers/eventController');
router.get('/',controller.home);
router.get('/events',controller.events);
router.get('/about',controller.about);
module.exports = router;
