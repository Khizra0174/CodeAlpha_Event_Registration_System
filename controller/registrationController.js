const Registration = require('../models/Registration');
const Event = require('../models/Event');

const registerForEvent = async (req, res, next) => {
  try {
    const user = req.user;
    const eventId = req.params.id;
    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    // Optionally check capacity
    if (event.capacity && event.capacity > 0) {
      const count = await Registration.countDocuments({ event: eventId, status: 'registered' });
      if (count >= event.capacity) return res.status(400).json({ message: 'Event is full' });
    }

    // Create registration (unique index prevents duplicates)
    const registration = await Registration.create({ user: user._id, event: eventId });
    res.status(201).json(registration);
  } catch (err) {
    // if duplicate key error (already registered)
    if (err.code === 11000) return res.status(400).json({ message: 'You have already registered for this event' });
    next(err);
  }
};

const getUserRegistrations = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const regs = await Registration.find({ user: userId }).populate('event');
    res.json(regs);
  } catch (err) { next(err); }
};

const cancelRegistration = async (req, res, next) => {
  try {
    const regId = req.params.id;
    const registration = await Registration.findById(regId);
    if (!registration) return res.status(404).json({ message: 'Registration not found' });
    // ensure user owns the registration (unless admin)
    if (registration.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not allowed to cancel this registration' });
    }
    registration.status = 'cancelled';
    await registration.save();
    res.json({ message: 'Registration cancelled', registration });
  } catch (err) { next(err); }
};

module.exports = { registerForEvent, getUserRegistrations, cancelRegistration };
