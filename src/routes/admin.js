const express = require('express');
const router = express.Router();
const { protect, requireRole } = require('../middleware/auth');
const Listing = require('../models/Listing');
const User = require('../models/User');
const { Review, Enquiry, Notification } = require('../models/Others');

// GET /api/admin/stats
router.get('/stats', protect, requireRole('admin'), async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalListings = await Listing.countDocuments();
    const pendingListings = await Listing.countDocuments({ status: 'pending' });
    const approvedListings = await Listing.countDocuments({ status: 'approved' });
    const totalEnquiries = await Enquiry.countDocuments();
    const totalReviews = await Review.countDocuments();
    const recentUsers = await User.find().sort({ createdAt: -1 }).limit(5).select('name email role createdAt');
    const pendingItems = await Listing.find({ status: 'pending' }).populate('owner', 'name email').sort({ createdAt: -1 }).limit(10);

    res.json({ totalUsers, totalListings, pendingListings, approvedListings, totalEnquiries, totalReviews, recentUsers, pendingItems });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// GET /api/admin/listings - all listings
router.get('/listings', protect, requireRole('admin'), async (req, res) => {
  try {
    const { status, search } = req.query;
    const query = {};
    if (status) query.status = status;
    if (search) query.name = { $regex: search, $options: 'i' };
    const listings = await Listing.find(query).populate('owner', 'name email').sort({ createdAt: -1 });
    res.json({ listings });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// PATCH /api/admin/listings/:id/approve
router.patch('/listings/:id/approve', protect, requireRole('admin'), async (req, res) => {
  try {
    const listing = await Listing.findByIdAndUpdate(req.params.id, {
      status: 'approved',
      rejectionReason: ''
    }, { new: true }).populate('owner');

    // Notify owner
    if (listing.owner) {
      const notification = await Notification.create({
        user: listing.owner._id,
        title: 'Listing Approved',
        message: `Your listing "${listing.name}" has been approved and is now live on CAMPFLIX!`,
        type: 'approval',
        link: '/pro/listings'
      });

      const io = req.app.get('io');
      const connectedUsers = req.app.get('connectedUsers');
      const ownerSocketId = connectedUsers.get(listing.owner._id.toString());
      if (ownerSocketId) {
        io.to(ownerSocketId).emit('listing_approved', {
          message: `Your listing "${listing.name}" is now live!`,
          listingId: listing._id
        });
      }
    }

    res.json(listing);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// PATCH /api/admin/listings/:id/reject
router.patch('/listings/:id/reject', protect, requireRole('admin'), async (req, res) => {
  try {
    const { reason } = req.body;
    const listing = await Listing.findByIdAndUpdate(req.params.id, {
      status: 'rejected',
      rejectionReason: reason || 'Does not meet our listing standards'
    }, { new: true }).populate('owner');

    if (listing.owner) {
      await Notification.create({
        user: listing.owner._id,
        title: 'Listing Needs Revision',
        message: `Your listing "${listing.name}" needs some changes: ${reason || 'Please review and resubmit.'}`,
        type: 'rejection',
        link: '/pro/listings'
      });

      const io = req.app.get('io');
      const connectedUsers = req.app.get('connectedUsers');
      const ownerSocketId = connectedUsers.get(listing.owner._id.toString());
      if (ownerSocketId) {
        io.to(ownerSocketId).emit('listing_rejected', {
          message: `Your listing "${listing.name}" needs revision`,
          listingId: listing._id
        });
      }
    }

    res.json(listing);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// DELETE /api/admin/listings/:id
router.delete('/listings/:id', protect, requireRole('admin'), async (req, res) => {
  try {
    await Listing.findByIdAndDelete(req.params.id);
    res.json({ message: 'Listing deleted' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// GET /api/admin/users
router.get('/users', protect, requireRole('admin'), async (req, res) => {
  try {
    const { search } = req.query;
    const query = {};
    if (search) query.$or = [{ name: { $regex: search, $options: 'i' } }, { email: { $regex: search, $options: 'i' } }];
    const users = await User.find(query).select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// PATCH /api/admin/users/:id
router.patch('/users/:id', protect, requireRole('admin'), async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true }).select('-password');
    res.json(user);
  } catch (err) { res.status(400).json({ message: err.message }); }
});

// DELETE /api/admin/users/:id
router.delete('/users/:id', protect, requireRole('admin'), async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User deleted' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
