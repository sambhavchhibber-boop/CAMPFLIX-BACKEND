const express = require('express');
const router = express.Router();
const { Enquiry, Notification } = require('../models/Others');
const Listing = require('../models/Listing');
const { protect, optionalAuth } = require('../middleware/auth');

router.post('/', optionalAuth, async (req, res) => {
  try {
    const { listing, name, phone, message } = req.body;
    const enquiry = await Enquiry.create({
      listing,
      user: req.user?._id,
      name,
      phone,
      message: message || ''
    });

    // Increment enquiry count
    const listingDoc = await Listing.findByIdAndUpdate(listing, { $inc: { enquiryCount: 1 } }, { new: true }).populate('owner');

    // Notify owner via socket
    if (listingDoc?.owner) {
      const io = req.app.get('io');
      const connectedUsers = req.app.get('connectedUsers');
      const ownerId = listingDoc.owner._id.toString();

      await Notification.create({
        user: listingDoc.owner._id,
        title: 'New Enquiry',
        message: `${name} has enquired about your listing "${listingDoc.name}"`,
        type: 'enquiry'
      });

      const ownerSocketId = connectedUsers.get(ownerId);
      if (ownerSocketId) {
        io.to(ownerSocketId).emit('new_enquiry', {
          message: `New enquiry for "${listingDoc.name}" from ${name}`,
          listingId: listing
        });
      }
    }

    res.status(201).json(enquiry);
  } catch (err) { res.status(400).json({ message: err.message }); }
});

router.get('/', protect, async (req, res) => {
  try {
    let query = {};
    if (req.user.role === 'owner') {
      const Listing = require('../models/Listing');
      const ownerListings = await Listing.find({ owner: req.user._id }).select('_id');
      const ids = ownerListings.map(l => l._id);
      query.listing = { $in: ids };
    } else if (req.user.role === 'student') {
      query.user = req.user._id;
    }
    const enquiries = await Enquiry.find(query)
      .populate('listing', 'name type')
      .sort({ createdAt: -1 });
    res.json(enquiries);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.patch('/:id/read', protect, async (req, res) => {
  try {
    const enquiry = await Enquiry.findByIdAndUpdate(req.params.id, { isRead: true, status: 'read' }, { new: true });
    res.json(enquiry);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
