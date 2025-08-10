const express = require('express');
const router = express.Router();
const { auth, requireAdmin } = require('../middleware/auth');
const { listEvents, getEvent, createEvent, updateEvent, deleteEvent } = require('../controller/eventController');

// Public list and details
router.get('/', listEvents);
router.get('/:id', getEvent);

// Protected admin routes to manage events
router.post('/', auth, requireAdmin, createEvent);
router.put('/:id', auth, requireAdmin, updateEvent);
router.delete('/:id', auth, requireAdmin, deleteEvent);

module.exports = router;
