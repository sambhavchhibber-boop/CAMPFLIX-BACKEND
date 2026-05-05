const mongoose = require('mongoose');

// Review Model
const reviewSchema = new mongoose.Schema({
  listing: { type: mongoose.Schema.Types.ObjectId, ref: 'Listing', required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  rating: { type: Number, min: 1, max: 5, required: true },
  comment: { type: String, required: true },
  isVerified: { type: Boolean, default: true },
  sapId: { type: String, default: '' },
  ownerReply: { type: String, default: '' },
  ownerReplyDate: Date
}, { timestamps: true });

// Enquiry Model
const enquirySchema = new mongoose.Schema({
  listing: { type: mongoose.Schema.Types.ObjectId, ref: 'Listing', required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  name: { type: String, required: true },
  phone: { type: String, required: true },
  message: { type: String, default: '' },
  isRead: { type: Boolean, default: false },
  status: { type: String, enum: ['new', 'read', 'replied'], default: 'new' }
}, { timestamps: true });

// Event Model
const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  category: { type: String, default: 'General' },
  date: { type: Date, required: true },
  location: { type: String, default: 'UPES Campus' },
  color: { type: String, default: '#c9a84c' },
  isImportant: { type: Boolean, default: false }
}, { timestamps: true });

// Notification Model
const notificationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  message: { type: String, required: true },
  type: { type: String, enum: ['approval', 'rejection', 'enquiry', 'review', 'system'], default: 'system' },
  isRead: { type: Boolean, default: false },
  link: { type: String, default: '' }
}, { timestamps: true });

const Review = mongoose.model('Review', reviewSchema);
const Enquiry = mongoose.model('Enquiry', enquirySchema);
const Event = mongoose.model('Event', eventSchema);
const Notification = mongoose.model('Notification', notificationSchema);

module.exports = { Review, Enquiry, Event, Notification };
