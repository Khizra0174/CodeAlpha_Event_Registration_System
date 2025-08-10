const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const { registerForEvent, getUserRegistrations, cancelRegistration } = require('../controller/registrationController');

// Register for an event
router.post('/:id/register', auth, registerForEvent);

// Get current user's registrations
router.get('/me', auth, getUserRegistrations);

// Cancel a registration by registration id
router.delete('/:id', auth, cancelRegistration);

module.exports = router;
