const express = require('express');
const router = express.Router();
const Listing = require('../models/Listing');
const { protect, optionalAuth, requireRole } = require('../middleware/auth');

// GET /api/listings - main fetch, NO status filter for seeded data
router.get('/', optionalAuth, async (req, res) => {
  try {
    const query = {};
    const { type, gender, sort, limit = 200, search, status } = req.query;

    // Only filter by status if explicitly requested AND user is admin/owner
    if (status && req.user && (req.user.role === 'admin' || req.user.role === 'owner')) {
      query.status = status;
    } else if (!req.user || req.user.role === 'student') {
      // Students only see approved listings
      query.status = 'approved';
    }
    // Admin with no status filter sees all

    if (type) query.type = type;
    if (gender) query.gender = gender;

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { address: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }

    let sortObj = { rating: -1 };
    if (sort === 'price_asc') sortObj = { price: 1 };
    else if (sort === 'price_desc') sortObj = { price: -1 };
    else if (sort === 'distance') sortObj = { distanceFromUPES: 1 };
    else if (sort === 'rating') sortObj = { rating: -1 };
    else if (sort === 'newest') sortObj = { createdAt: -1 };

    const listings = await Listing.find(query)
      .sort(sortObj)
      .limit(parseInt(limit))
      .populate('owner', 'name email');

    res.json({ listings, total: listings.length });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/listings/owner/mine
router.get('/owner/mine', protect, requireRole('owner', 'admin'), async (req, res) => {
  try {
    const query = req.user.role === 'admin' ? {} : { owner: req.user._id };
    const listings = await Listing.find(query).sort({ createdAt: -1 });
    res.json({ listings });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/listings/:id
router.get('/:id', optionalAuth, async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id).populate('owner', 'name email phone');
    if (!listing) return res.status(404).json({ message: 'Listing not found' });

    // Increment view count
    listing.viewCount += 1;
    await listing.save();

    res.json(listing);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/listings - owner creates listing
router.post('/', protect, requireRole('owner', 'admin'), async (req, res) => {
  try {
    const listingData = {
      ...req.body,
      owner: req.user._id,
      status: req.user.role === 'admin' ? 'approved' : 'pending'
    };
    const listing = await Listing.create(listingData);
    res.status(201).json(listing);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT /api/listings/:id
router.put('/:id', protect, requireRole('owner', 'admin'), async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) return res.status(404).json({ message: 'Listing not found' });

    if (req.user.role !== 'admin' && listing.owner?.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    // If owner resubmits after rejection, set back to pending
    if (req.user.role === 'owner' && listing.status === 'rejected') {
      req.body.status = 'pending';
      req.body.rejectionReason = '';
    }

    const updated = await Listing.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE /api/listings/:id
router.delete('/:id', protect, requireRole('owner', 'admin'), async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) return res.status(404).json({ message: 'Listing not found' });

    if (req.user.role !== 'admin' && listing.owner?.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await listing.deleteOne();
    res.json({ message: 'Listing deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PATCH /api/listings/:id/availability
router.patch('/:id/availability', protect, requireRole('owner', 'admin'), async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) return res.status(404).json({ message: 'Not found' });

    listing.isAvailable = !listing.isAvailable;
    await listing.save();
    res.json(listing);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
