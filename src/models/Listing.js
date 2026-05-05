const mongoose = require('mongoose');

const roomTypeSchema = new mongoose.Schema({
  type: String,
  price: Number,
  available: { type: Boolean, default: true }
});

const messDetailsSchema = new mongoose.Schema({
  available: { type: Boolean, default: false },
  type: { type: String, enum: ['veg', 'nonveg', 'both'], default: 'veg' },
  mealsPerDay: { type: Number, default: 3 },
  messRating: { type: Number, default: 0 },
  monthlyMessCharge: { type: Number, default: 0 },
  menu: [String]
});

const campfixRecommendationSchema = new mongoose.Schema({
  recommend: { type: Boolean, default: true },
  reason: String,
  score: { type: Number, default: 80 }
});

const listingSchema = new mongoose.Schema({
  name: { type: String, required: true, index: true },
  type: { type: String, enum: ['hostel', 'pg', 'gym', 'cafe', 'laundry', 'faculty'], required: true },
  gender: { type: String, enum: ['boys', 'girls', 'mixed'], default: 'mixed' },
  address: { type: String, required: true },
  distanceFromUPES: { type: Number, default: 0.5 },
  walkTime: { type: Number, default: 7 },
  price: { type: Number, required: true },
  priceUnit: { type: String, enum: ['month', 'piece', 'meal', 'session', 'day'], default: 'month' },
  phone: { type: String, default: '' },
  amenities: [String],
  roomTypes: [roomTypeSchema],
  lifestyleScore: { type: Number, min: 0, max: 6, default: 3 },
  rating: { type: Number, min: 0, max: 5, default: 4.0 },
  totalReviews: { type: Number, default: 0 },
  isAvailable: { type: Boolean, default: true },
  status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'approved' },
  isVerified: { type: Boolean, default: true },
  tags: [String],
  description: { type: String, default: '' },
  messDetails: messDetailsSchema,
  coordinates: {
    lat: { type: Number, default: 30.4143 },
    lng: { type: Number, default: 77.9703 }
  },
  mapsUrl: { type: String, default: 'https://maps.google.com' },
  viewCount: { type: Number, default: 0 },
  enquiryCount: { type: Number, default: 0 },
  campfixRecommendation: campfixRecommendationSchema,
  images: [String],
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  rejectionReason: { type: String, default: '' }
}, { timestamps: true });

listingSchema.index({ name: 'text', description: 'text', address: 'text' });

module.exports = mongoose.model('Listing', listingSchema);
