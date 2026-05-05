const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const User = require('../models/User');
const Listing = require('../models/Listing');
const { Review, Enquiry } = require('../models/Others');

router.get('/stats', protect, async (req, res) => {
  try {
    let stats = {};
    if (req.user.role === 'student') {
      const user = await User.findById(req.user._id);
      const reviewCount = await Review.countDocuments({ user: req.user._id });
      const enquiryCount = await Enquiry.countDocuments({ user: req.user._id });
      stats = {
        savedCount: user.savedListings?.length || 0,
        reviewCount,
        enquiryCount
      };
    } else if (req.user.role === 'owner') {
      const listings = await Listing.find({ owner: req.user._id });
      const totalViews = listings.reduce((sum, l) => sum + (l.viewCount || 0), 0);
      const totalEnquiries = listings.reduce((sum, l) => sum + (l.enquiryCount || 0), 0);
      const avgRating = listings.length ? listings.reduce((sum, l) => sum + (l.rating || 0), 0) / listings.length : 0;
      const enquiries = await Enquiry.find({ listing: { $in: listings.map(l => l._id) } }).populate('listing', 'name').sort({ createdAt: -1 }).limit(5);
      stats = {
        totalListings: listings.length,
        approvedListings: listings.filter(l => l.status === 'approved').length,
        pendingListings: listings.filter(l => l.status === 'pending').length,
        rejectedListings: listings.filter(l => l.status === 'rejected').length,
        totalViews,
        totalEnquiries,
        avgRating: Math.round(avgRating * 10) / 10,
        recentEnquiries: enquiries
      };
    }
    res.json(stats);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
