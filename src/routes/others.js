const express = require('express');

// ---- SAVED ----
const savedRouter = express.Router();
const User = require('../models/User');
const { protect } = require('../middleware/auth');

savedRouter.get('/', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('savedListings');
    res.json(user.savedListings || []);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

savedRouter.post('/:id', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const idx = user.savedListings.indexOf(req.params.id);
    if (idx > -1) {
      user.savedListings.splice(idx, 1);
      await user.save();
      return res.json({ saved: false, message: 'Removed from saved' });
    }
    user.savedListings.push(req.params.id);
    await user.save();
    res.json({ saved: true, message: 'Saved successfully' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

savedRouter.delete('/:id', protect, async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.user._id, { $pull: { savedListings: req.params.id } });
    res.json({ message: 'Removed from saved' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports.savedRouter = savedRouter;

// ---- EVENTS ----
const eventsRouter = express.Router();
const { Event } = require('../models/Others');

eventsRouter.get('/', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 20;
    const events = await Event.find().sort({ date: 1 }).limit(limit);
    res.json(events);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports.eventsRouter = eventsRouter;

// ---- NOTIFICATIONS ----
const notifRouter = express.Router();
const { Notification } = require('../models/Others');

notifRouter.get('/', protect, async (req, res) => {
  try {
    const notifications = await Notification.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(20);
    res.json(notifications);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

notifRouter.patch('/:id/read', protect, async (req, res) => {
  try {
    const n = await Notification.findByIdAndUpdate(req.params.id, { isRead: true }, { new: true });
    res.json(n);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

notifRouter.patch('/read-all', protect, async (req, res) => {
  try {
    await Notification.updateMany({ user: req.user._id }, { isRead: true });
    res.json({ message: 'All read' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports.notifRouter = notifRouter;

// ---- SERVICES ----
const servicesRouter = express.Router();
const Listing = require('../models/Listing');

servicesRouter.get('/', async (req, res) => {
  try {
    const { type } = req.query;
    const query = { status: 'approved' };
    if (type) query.type = type;
    const listings = await Listing.find(query).sort({ rating: -1 }).limit(50);
    res.json({ listings });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports.servicesRouter = servicesRouter;
