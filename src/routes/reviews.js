// reviews.js
const express = require('express');
const router = express.Router();
const { Review } = require('../models/Others');
const Listing = require('../models/Listing');
const { protect, optionalAuth } = require('../middleware/auth');

router.get('/:listingId', optionalAuth, async (req, res) => {
  try {
    const reviews = await Review.find({ listing: req.params.listingId })
      .populate('user', 'name sapId email')
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.post('/:listingId', protect, async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const review = await Review.create({
      listing: req.params.listingId,
      user: req.user._id,
      rating,
      comment,
      isVerified: !!(req.user.sapId),
      sapId: req.user.sapId || ''
    });

    // Update listing rating
    const reviews = await Review.find({ listing: req.params.listingId });
    const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
    await Listing.findByIdAndUpdate(req.params.listingId, {
      rating: Math.round(avgRating * 10) / 10,
      totalReviews: reviews.length
    });

    const populated = await review.populate('user', 'name sapId email');
    res.status(201).json(populated);
  } catch (err) { res.status(400).json({ message: err.message }); }
});

router.patch('/:id/reply', protect, async (req, res) => {
  try {
    const review = await Review.findByIdAndUpdate(req.params.id, {
      ownerReply: req.body.reply,
      ownerReplyDate: new Date()
    }, { new: true });
    res.json(review);
  } catch (err) { res.status(400).json({ message: err.message }); }
});

module.exports = router;
