require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./src/models/User');
const Listing = require('./src/models/Listing');
const { Review, Event, Notification, Enquiry } = require('./src/models/Others');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/campflix';

const listings = [
  // ========== BOYS HOSTELS/PGs (11) ==========
  {
    name: 'Agrasen Mansion PG',
    type: 'pg', gender: 'boys',
    address: 'Near UPES Gate 1, Pondha, Dehradun',
    distanceFromUPES: 0.6, walkTime: 8, price: 5000, priceUnit: 'month',
    phone: '9876543210',
    amenities: ['WiFi', 'Hot Water', 'In-house Gym', 'CCTV', 'Power Backup', '24/7 Security', 'Mountain View', 'Study Room', 'AC Available'],
    roomTypes: [
      { type: 'Single', price: 6500, available: true },
      { type: 'Double Sharing', price: 5000, available: true },
      { type: 'Triple Sharing', price: 4000, available: false }
    ],
    lifestyleScore: 5, rating: 4.6, totalReviews: 48, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Gym Included', 'Mountain View', '17 Years Established', 'Popular'],
    description: 'Agrasen Mansion PG has been a landmark for UPES boys for 17 years. Known for its in-house gym and spectacular mountain view from the rooftop, this PG is a favorite among students who want quality living without paying Stanza prices. The 4-meal-a-day mess serves freshly cooked food and has a dedicated nutritionist visit every Tuesday.',
    messDetails: { available: true, type: 'both', mealsPerDay: 4, messRating: 4.3, monthlyMessCharge: 0, menu: ['Morning Tea & Snacks', 'Breakfast - Poha/Paratha', 'Lunch - Dal Sabzi Roti Rice', 'Evening Tea & Snacks', 'Dinner - Full Meal'] },
    coordinates: { lat: 30.4119, lng: 77.9680 },
    mapsUrl: 'https://maps.google.com/?q=30.4119,77.9680',
    campfixRecommendation: { recommend: true, reason: 'Best value for money with 17 years of trust, included gym, and 4-meal mess. A CAMPFLIX top pick for boys.', score: 92 }
  },
  {
    name: 'Ashoka Boys Hostel (Stanza Living)',
    type: 'hostel', gender: 'boys',
    address: 'Pondha Road, Near UPES, Dehradun',
    distanceFromUPES: 1.0, walkTime: 13, price: 13799, priceUnit: 'month',
    phone: '9988776655',
    amenities: ['High-Speed WiFi', 'Biometric Entry', 'Daily Housekeeping', 'AC', 'Swiggy Access', 'Blinkit Access', 'CCTV', 'Elevator', 'Study Lounge', 'Power Backup'],
    roomTypes: [
      { type: 'Single AC', price: 13799, available: true },
      { type: 'Double AC', price: 11499, available: true }
    ],
    lifestyleScore: 4, rating: 4.3, totalReviews: 62, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Stanza Living', 'Premium', 'Daily Housekeeping', 'Biometric'],
    description: 'Stanza Living Ashoka is the premium hostel experience near UPES. Daily housekeeping, biometric security, and instant Swiggy/Blinkit deliverables make this a hotel-like experience. Perfect for students whose parents want the safest, most managed option. Slightly far from campus but runs a shuttle bus on request.',
    messDetails: { available: true, type: 'both', mealsPerDay: 3, messRating: 4.0, monthlyMessCharge: 3500, menu: ['Breakfast Buffet', 'Lunch Buffet', 'Dinner Buffet'] },
    coordinates: { lat: 30.4105, lng: 77.9665 },
    mapsUrl: 'https://maps.google.com/?q=30.4105,77.9665',
    campfixRecommendation: { recommend: true, reason: 'Premium managed living with biometric security and daily housekeeping. Great for students who value convenience over cost.', score: 85 }
  },
  {
    name: 'Green View PG',
    type: 'pg', gender: 'boys',
    address: 'Bidholi Village Road, Dehradun',
    distanceFromUPES: 0.4, walkTime: 5, price: 5500, priceUnit: 'month',
    phone: '9123456789',
    amenities: ['WiFi', 'Hot Water', 'Water Purifier on Every Floor', 'CCTV', 'Parking', 'Quiet Environment', 'Study Room'],
    roomTypes: [
      { type: 'Single', price: 6800, available: true },
      { type: 'Double Sharing', price: 5500, available: true }
    ],
    lifestyleScore: 4, rating: 4.2, totalReviews: 35, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Quietest PG', 'Close to Campus', 'Water Purifier Every Floor'],
    description: 'Green View PG is renowned as the quietest PG near UPES — perfect for students who prioritize a calm study environment. Every floor has a water purifier, and the landlord is extremely cooperative. Only 0.4km from campus, you can literally walk back between lectures.',
    messDetails: { available: true, type: 'veg', mealsPerDay: 3, messRating: 3.9, monthlyMessCharge: 2500, menu: ['Breakfast', 'Lunch', 'Dinner'] },
    coordinates: { lat: 30.4125, lng: 77.9695 },
    mapsUrl: 'https://maps.google.com/?q=30.4125,77.9695',
    campfixRecommendation: { recommend: true, reason: 'Quietest PG near UPES. Ideal for serious students who need a calm environment to study.', score: 78 }
  },
  {
    name: 'Campus Edge PG',
    type: 'pg', gender: 'boys',
    address: 'UPES Gate 1 Road, Bidholi, Dehradun',
    distanceFromUPES: 0.2, walkTime: 3, price: 6800, priceUnit: 'month',
    phone: '9000000001',
    amenities: ['WiFi', 'Hot Water', 'AC', 'CCTV', 'Power Backup', 'Mess Included', 'Study Room', '24x7 Security'],
    roomTypes: [
      { type: 'Single AC', price: 8000, available: false },
      { type: 'Double Sharing', price: 6800, available: false }
    ],
    lifestyleScore: 6, rating: 4.8, totalReviews: 91, isAvailable: false, status: 'approved', isVerified: true,
    tags: ['ALWAYS FULL', 'Waitlist Only', 'Closest to UPES', 'Most Sought After'],
    description: 'Campus Edge PG is just 200 metres from the UPES main gate — making it the most strategically located PG in Bidholi. It fills up completely within 2 weeks of each admission cycle and operates on a pure waitlist basis. If you want this one, you need to register your interest the moment UPES sends your admission confirmation.',
    messDetails: { available: true, type: 'both', mealsPerDay: 4, messRating: 4.5, monthlyMessCharge: 0, menu: ['Morning Tea', 'Breakfast', 'Lunch', 'Evening Snacks', 'Dinner'] },
    coordinates: { lat: 30.4140, lng: 77.9700 },
    mapsUrl: 'https://maps.google.com/?q=30.4140,77.9700',
    campfixRecommendation: { recommend: true, reason: 'The closest PG to campus — 200m from UPES gate. Almost always full. Book immediately if a spot opens.', score: 95 }
  },
  {
    name: 'Sunrise Boys Hostel',
    type: 'hostel', gender: 'boys',
    address: 'Pondha, Near Bidholi Chowk, Dehradun',
    distanceFromUPES: 0.7, walkTime: 9, price: 4800, priceUnit: 'month',
    phone: '9111222333',
    amenities: ['WiFi', 'Hot Water', 'CCTV', 'Common TV Lounge', 'Parking'],
    roomTypes: [
      { type: 'Double Sharing', price: 4800, available: true },
      { type: 'Triple Sharing', price: 3800, available: true }
    ],
    lifestyleScore: 3, rating: 3.9, totalReviews: 28, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Budget Friendly', 'No Frills'],
    description: 'Sunrise Boys Hostel is the go-to budget option for boys who want clean accommodation without paying for extras. No gym, no AC, no frills — but reliable WiFi, hot water, and a basic mess. Great for students on a tight scholarship budget.',
    messDetails: { available: true, type: 'veg', mealsPerDay: 3, messRating: 3.5, monthlyMessCharge: 2000, menu: ['Breakfast', 'Lunch', 'Dinner'] },
    coordinates: { lat: 30.4112, lng: 77.9672 },
    mapsUrl: 'https://maps.google.com/?q=30.4112,77.9672',
    campfixRecommendation: { recommend: true, reason: 'Best budget pick for boys. Clean, functional, and honest value for money.', score: 70 }
  },
  {
    name: 'Doon Scholars Boys Hostel',
    type: 'hostel', gender: 'boys',
    address: 'Near UPES, Bidholi, Dehradun',
    distanceFromUPES: 0.8, walkTime: 11, price: 5200, priceUnit: 'month',
    phone: '9222333444',
    amenities: ['WiFi', 'Hot Water', 'AC Study Hall', 'In-house Gym', 'CCTV', 'Reading Room'],
    roomTypes: [
      { type: 'Single', price: 6200, available: true },
      { type: 'Double Sharing', price: 5200, available: true }
    ],
    lifestyleScore: 4, rating: 4.1, totalReviews: 41, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['AC Study Hall', 'Gym Included', 'Scholar Friendly'],
    description: 'Doon Scholars is purpose-built for serious students. The AC study hall is open 24 hours and has individual desk lamps for every seat. The in-house gym opens at 5 AM for early risers. Management maintains strict quiet hours after 10 PM.',
    messDetails: { available: true, type: 'both', mealsPerDay: 3, messRating: 4.0, monthlyMessCharge: 2800, menu: ['Breakfast', 'Lunch', 'Dinner'] },
    coordinates: { lat: 30.4108, lng: 77.9660 },
    mapsUrl: 'https://maps.google.com/?q=30.4108,77.9660',
    campfixRecommendation: { recommend: true, reason: 'Excellent for academically focused students. The 24-hour AC study hall is a standout feature.', score: 74 }
  },
  {
    name: 'Avalon Boys Hostel (Stanza Living)',
    type: 'hostel', gender: 'boys',
    address: 'Pondha Main Road, Dehradun',
    distanceFromUPES: 1.2, walkTime: 16, price: 16299, priceUnit: 'month',
    phone: '9344556677',
    amenities: ['300 Mbps WiFi', 'Pool Table', 'Gaming Zone', 'AC', 'Daily Housekeeping', 'Gym', 'Elevator', 'Biometric', 'CCTV', 'Study Lounge', 'Smart TV Lounge'],
    roomTypes: [
      { type: 'Single Premium', price: 16299, available: true },
      { type: 'Double Premium', price: 14299, available: true }
    ],
    lifestyleScore: 5, rating: 4.4, totalReviews: 55, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Stanza Living', 'Gaming Zone', 'Pool Table', '300 Mbps WiFi', 'Premium'],
    description: 'Avalon by Stanza is the lifestyle upgrade. Pool table, gaming zone with PS5 and gaming PCs, 300 Mbps WiFi, and a premium study lounge. If your semester allowance allows it, Avalon gives you the closest thing to a premium student apartment experience near UPES.',
    messDetails: { available: true, type: 'both', mealsPerDay: 3, messRating: 4.1, monthlyMessCharge: 3800, menu: ['Breakfast Buffet', 'Lunch Buffet', 'Dinner Buffet'] },
    coordinates: { lat: 30.4098, lng: 77.9650 },
    mapsUrl: 'https://maps.google.com/?q=30.4098,77.9650',
    campfixRecommendation: { recommend: true, reason: 'Top-tier lifestyle experience with gaming zone, pool table, and 300 Mbps WiFi. Best Stanza option for boys.', score: 89 }
  },
  {
    name: 'Ambrosia Meadows PG',
    type: 'pg', gender: 'boys',
    address: 'Bidholi Road, Near Gate 2, Dehradun',
    distanceFromUPES: 0.7, walkTime: 9, price: 8500, priceUnit: 'month',
    phone: '9455667788',
    amenities: ['WiFi', 'Hot Water', 'AC', 'Badminton Court', 'Basketball Court', 'Rooftop Terrace', 'CCTV', 'Power Backup', 'Gym', 'Study Room'],
    roomTypes: [
      { type: 'Single AC', price: 9500, available: true },
      { type: 'Double Sharing AC', price: 8500, available: true }
    ],
    lifestyleScore: 5, rating: 4.4, totalReviews: 39, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Badminton Court', 'Basketball Court', 'Rooftop Terrace', 'Sports PG'],
    description: 'Ambrosia Meadows is the sports PG. Full-size badminton court, basketball half-court, and a rooftop terrace for evening hangouts. Perfect for sporty students who want to maintain an active lifestyle without paying for a separate gym membership.',
    messDetails: { available: true, type: 'both', mealsPerDay: 4, messRating: 4.2, monthlyMessCharge: 0, menu: ['Morning Tea', 'Breakfast', 'Lunch', 'Evening Snacks', 'Dinner'] },
    coordinates: { lat: 30.4115, lng: 77.9685 },
    mapsUrl: 'https://maps.google.com/?q=30.4115,77.9685',
    campfixRecommendation: { recommend: true, reason: 'Only PG near UPES with badminton court, basketball court, AND rooftop terrace. Perfect for sporty students.', score: 84 }
  },
  {
    name: 'Maa Bhagwati PG',
    type: 'pg', gender: 'boys',
    address: 'Bidholi Village, Dehradun',
    distanceFromUPES: 0.9, walkTime: 12, price: 4200, priceUnit: 'month',
    phone: '9566778899',
    amenities: ['Basic WiFi', 'Hot Water', 'Common TV'],
    roomTypes: [
      { type: 'Triple Sharing', price: 4200, available: true }
    ],
    lifestyleScore: 2, rating: 3.4, totalReviews: 19, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Most Affordable', 'Triple Only', 'Basic'],
    description: 'Maa Bhagwati PG offers the most affordable accommodation near UPES. Triple sharing only, basic amenities, and functional hot water. Perfect for students on extreme budget constraints. Not recommended unless budget is the only consideration.',
    messDetails: { available: true, type: 'veg', mealsPerDay: 2, messRating: 3.2, monthlyMessCharge: 1800, menu: ['Lunch', 'Dinner'] },
    coordinates: { lat: 30.4102, lng: 77.9658 },
    mapsUrl: 'https://maps.google.com/?q=30.4102,77.9658',
    campfixRecommendation: { recommend: false, reason: 'Very basic facilities. Only for extreme budget constraints. Consider Sunrise Boys Hostel for a better experience.', score: 55 }
  },
  {
    name: 'Krishna Niwas PG',
    type: 'pg', gender: 'boys',
    address: 'Near Sai Mandir, Bidholi, Dehradun',
    distanceFromUPES: 0.8, walkTime: 10, price: 4800, priceUnit: 'month',
    phone: '9677889900',
    amenities: ['WiFi', 'Hot Water', 'Peaceful Environment', 'Parking', 'CCTV'],
    roomTypes: [
      { type: 'Single', price: 5800, available: true },
      { type: 'Double Sharing', price: 4800, available: true }
    ],
    lifestyleScore: 3, rating: 4.0, totalReviews: 26, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Near Sai Mandir', 'Peaceful', 'Good Owner'],
    description: 'Krishna Niwas is a peaceful, well-maintained PG near the Sai Mandir. The owner is known to be extremely cooperative and responsive. Good for students who want a calm, safe environment without the premium pricing.',
    messDetails: { available: true, type: 'veg', mealsPerDay: 3, messRating: 3.7, monthlyMessCharge: 2200, menu: ['Breakfast', 'Lunch', 'Dinner'] },
    coordinates: { lat: 30.4110, lng: 77.9675 },
    mapsUrl: 'https://maps.google.com/?q=30.4110,77.9675',
    campfixRecommendation: { recommend: true, reason: 'Peaceful environment near Sai Mandir with a cooperative owner. Good for students who value calm living.', score: 62 }
  },
  {
    name: 'Patel Boys PG',
    type: 'pg', gender: 'boys',
    address: 'Pondha, Dehradun',
    distanceFromUPES: 1.0, walkTime: 13, price: 4500, priceUnit: 'month',
    phone: '9788990011',
    amenities: ['WiFi', 'Hot Water', 'Common Area'],
    roomTypes: [
      { type: 'Double Sharing', price: 4500, available: true },
      { type: 'Triple Sharing', price: 3800, available: true }
    ],
    lifestyleScore: 2, rating: 3.5, totalReviews: 15, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Basic', 'Budget'],
    description: 'Patel Boys PG is a basic budget option. Functional WiFi and hot water. Management can be slow to respond to maintenance requests. Only recommended if better options are unavailable.',
    messDetails: { available: false, type: 'veg', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4100, lng: 77.9655 },
    mapsUrl: 'https://maps.google.com/?q=30.4100,77.9655',
    campfixRecommendation: { recommend: false, reason: 'Below average facilities and slow maintenance response. Look at Sunrise Boys Hostel as a better alternative.', score: 52 }
  },

  // ========== GIRLS HOSTELS/PGs (10) ==========
  {
    name: 'Lalita Girls PG',
    type: 'pg', gender: 'girls',
    address: 'Bidholi, Near UPES Gate, Dehradun',
    distanceFromUPES: 0.5, walkTime: 6, price: 6000, priceUnit: 'month',
    phone: '9800001111',
    amenities: ['WiFi', 'Hot Water', 'Biometric Entry', 'Female Warden 24x7', 'AC', 'CCTV', 'Mess Included', 'Power Backup', 'Study Room', 'Common Room'],
    roomTypes: [
      { type: 'Single AC', price: 7500, available: false },
      { type: 'Double Sharing', price: 6000, available: true },
      { type: 'Triple Sharing', price: 5000, available: true }
    ],
    lifestyleScore: 6, rating: 4.8, totalReviews: 87, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['CAMPFLIX #1 Girls', 'Biometric', 'Female Warden', '4 Meals', 'Most Trusted'],
    description: 'Lalita Girls PG is CAMPFLIX\'s number one recommendation for girls near UPES. With biometric entry, a resident female warden on duty 24x7, 4-meal daily mess, and a spotless safety record spanning 12 years, this is the gold standard for girls accommodation. Parents consistently rate this as their first choice for their daughters.',
    messDetails: { available: true, type: 'veg', mealsPerDay: 4, messRating: 4.5, monthlyMessCharge: 0, menu: ['Morning Tea & Breakfast', 'Lunch - Rajma/Paneer Rotation', 'Evening Snacks', 'Dinner - Full Thali'] },
    coordinates: { lat: 30.4130, lng: 77.9710 },
    mapsUrl: 'https://maps.google.com/?q=30.4130,77.9710',
    campfixRecommendation: { recommend: true, reason: 'CAMPFLIX #1 for girls. Biometric entry, female warden 24x7, 4-meal mess, and 12 years of trust. Parents\' top choice.', score: 96 }
  },
  {
    name: "Ranjeeta's Kitchen Girls PG",
    type: 'pg', gender: 'girls',
    address: 'Garden Road, Bidholi, Dehradun',
    distanceFromUPES: 0.6, walkTime: 8, price: 5200, priceUnit: 'month',
    phone: '9900002222',
    amenities: ['WiFi', 'Hot Water', 'Female Warden', 'Garden Area', 'CCTV', 'Power Backup'],
    roomTypes: [
      { type: 'Single', price: 6200, available: true },
      { type: 'Double Sharing', price: 5200, available: true }
    ],
    lifestyleScore: 4, rating: 4.5, totalReviews: 63, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Best Mess', 'Home-Cooked', 'Garden Area', 'Highest Mess Rating'],
    description: "Ranjeeta's Kitchen Girls PG is famous across UPES for one thing: the food. Auntie Ranjeeta cooks personally every day, and the mess rating of 4.6 is the highest of any PG near campus. Girls say it's the closest thing to home-cooked food they've had since leaving for college. Beautiful garden area for evening relaxation.",
    messDetails: { available: true, type: 'veg', mealsPerDay: 3, messRating: 4.6, monthlyMessCharge: 0, menu: ['Breakfast - Paratha/Aloo Sabzi', 'Lunch - 4 Course Meal', 'Dinner - Fresh Roti Dal Sabzi'] },
    coordinates: { lat: 30.4122, lng: 77.9705 },
    mapsUrl: 'https://maps.google.com/?q=30.4122,77.9705',
    campfixRecommendation: { recommend: true, reason: 'Highest mess rating near UPES (4.6). If food quality is your priority, this is your place.', score: 83 }
  },
  {
    name: 'Cozy Nest Girls PG',
    type: 'pg', gender: 'girls',
    address: 'Near UPES Medical Centre, Bidholi, Dehradun',
    distanceFromUPES: 0.45, walkTime: 6, price: 5500, priceUnit: 'month',
    phone: '9011003333',
    amenities: ['WiFi', 'Hot Water', 'Female Warden', 'Near Medical Centre', 'CCTV', 'Power Backup', 'Study Room'],
    roomTypes: [
      { type: 'Double Sharing', price: 5500, available: true },
      { type: 'Triple Sharing', price: 4500, available: true }
    ],
    lifestyleScore: 4, rating: 4.2, totalReviews: 37, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Near Medical Centre', 'Safe', 'Female Warden'],
    description: 'Cozy Nest is strategically located right next to the UPES Medical Centre. For girls with health concerns or those who want the reassurance of being minutes from medical care, this location advantage is significant. Female warden on premises at all times.',
    messDetails: { available: true, type: 'veg', mealsPerDay: 3, messRating: 3.9, monthlyMessCharge: 2500, menu: ['Breakfast', 'Lunch', 'Dinner'] },
    coordinates: { lat: 30.4128, lng: 77.9698 },
    mapsUrl: 'https://maps.google.com/?q=30.4128,77.9698',
    campfixRecommendation: { recommend: true, reason: 'Best located for safety — next to UPES Medical Centre. Female warden ensures 24x7 security.', score: 79 }
  },
  {
    name: 'Aashirwad Girls Hostel',
    type: 'hostel', gender: 'girls',
    address: 'Pondha Road, Bidholi, Dehradun',
    distanceFromUPES: 0.7, walkTime: 9, price: 5800, priceUnit: 'month',
    phone: '9122004444',
    amenities: ['WiFi', 'Hot Water', 'CCTV', 'Female Warden', 'Power Backup', 'Common Room', 'Parking'],
    roomTypes: [
      { type: 'Single', price: 7000, available: true },
      { type: 'Double Sharing', price: 5800, available: true }
    ],
    lifestyleScore: 3, rating: 4.1, totalReviews: 44, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['10+ Years Established', 'Trusted', 'Girls Only'],
    description: 'Aashirwad Girls Hostel has been operating for over 10 years near UPES. Known for its strict management and high security standards. The experienced female warden knows every girl by name. A trusted, established option for parents.',
    messDetails: { available: true, type: 'veg', mealsPerDay: 3, messRating: 3.8, monthlyMessCharge: 2600, menu: ['Breakfast', 'Lunch', 'Dinner'] },
    coordinates: { lat: 30.4118, lng: 77.9688 },
    mapsUrl: 'https://maps.google.com/?q=30.4118,77.9688',
    campfixRecommendation: { recommend: true, reason: '10+ years of trusted operation. High security standards and experienced management.', score: 72 }
  },
  {
    name: 'Youth Gems Girls PG',
    type: 'pg', gender: 'girls',
    address: 'Bidholi, Dehradun',
    distanceFromUPES: 0.6, walkTime: 8, price: 5000, priceUnit: 'month',
    phone: '9233005555',
    amenities: ['WiFi', 'Hot Water', 'CCTV', 'Female Warden', 'Common Room'],
    roomTypes: [
      { type: 'Double Sharing', price: 5000, available: true },
      { type: 'Triple Sharing', price: 4200, available: true }
    ],
    lifestyleScore: 3, rating: 3.9, totalReviews: 28, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Budget Girls', 'Clean', 'Safe'],
    description: 'Youth Gems is the budget champion for girls. Basic but clean, with female warden and functional WiFi. Perfect for girls who want safety without premium pricing.',
    messDetails: { available: true, type: 'veg', mealsPerDay: 3, messRating: 3.6, monthlyMessCharge: 2300, menu: ['Breakfast', 'Lunch', 'Dinner'] },
    coordinates: { lat: 30.4120, lng: 77.9690 },
    mapsUrl: 'https://maps.google.com/?q=30.4120,77.9690',
    campfixRecommendation: { recommend: true, reason: 'Best budget option for girls. Clean, safe, and reliable.', score: 68 }
  },
  {
    name: 'JMD Girls Hostel (Stanza Living)',
    type: 'hostel', gender: 'girls',
    address: 'Pondha, Near UPES, Dehradun',
    distanceFromUPES: 1.0, walkTime: 13, price: 18299, priceUnit: 'month',
    phone: '9344006666',
    amenities: ['Pool Table', 'Workout Zone', 'Attached Balconies', 'AC', 'Daily Housekeeping', 'Biometric', 'High-Speed WiFi', 'Study Lounge', 'Smart TV Lounge'],
    roomTypes: [
      { type: 'Single Premium', price: 18299, available: true },
      { type: 'Double Premium', price: 15999, available: true }
    ],
    lifestyleScore: 5, rating: 4.5, totalReviews: 52, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Stanza Living', 'Pool Table', 'Workout Zone', 'Attached Balconies'],
    description: 'JMD by Stanza Living offers girls a premium lifestyle with pool table, dedicated workout zone, and rooms with attached balconies. Daily housekeeping and biometric security. A premium experience for girls who want the best.',
    messDetails: { available: true, type: 'both', mealsPerDay: 3, messRating: 4.1, monthlyMessCharge: 3800, menu: ['Breakfast Buffet', 'Lunch Buffet', 'Dinner Buffet'] },
    coordinates: { lat: 30.4103, lng: 77.9662 },
    mapsUrl: 'https://maps.google.com/?q=30.4103,77.9662',
    campfixRecommendation: { recommend: true, reason: 'Premium Stanza Living for girls with pool table, workout zone, and attached balconies.', score: 87 }
  },
  {
    name: 'Carlton Hills Girls (Stanza Living)',
    type: 'hostel', gender: 'girls',
    address: 'Carlton Road, Bidholi, Dehradun',
    distanceFromUPES: 1.1, walkTime: 14, price: 18299, priceUnit: 'month',
    phone: '9455007777',
    amenities: ['Yoga Room', 'Smart TV Lounge', 'Weekend Pool Access', 'AC', 'Daily Housekeeping', 'Biometric', '300 Mbps WiFi', 'Terrace Garden', 'Study Lounge', 'Mini Kitchen'],
    roomTypes: [
      { type: 'Single Deluxe', price: 18299, available: true },
      { type: 'Double Deluxe', price: 16299, available: true }
    ],
    lifestyleScore: 6, rating: 4.6, totalReviews: 61, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Highest Amenities', 'Yoga Room', 'Pool Access', 'Smart TV', 'Best Girls Stanza'],
    description: 'Carlton Hills is the pinnacle of girls accommodation near UPES. Yoga room, weekend pool access, smart TV lounge, terrace garden, and a mini kitchen on every floor. The highest amenity score of any girls hostel. If your budget allows it, this is the best girls living experience near UPES.',
    messDetails: { available: true, type: 'both', mealsPerDay: 3, messRating: 4.3, monthlyMessCharge: 4000, menu: ['Breakfast Buffet', 'Lunch Buffet', 'Dinner Buffet with Dessert'] },
    coordinates: { lat: 30.4095, lng: 77.9645 },
    mapsUrl: 'https://maps.google.com/?q=30.4095,77.9645',
    campfixRecommendation: { recommend: true, reason: 'Highest amenity score for girls — yoga room, pool access, smart TV lounge. The best girls Stanza near UPES.', score: 91 }
  },
  {
    name: 'Shubh Shakti Girls Hostel',
    type: 'hostel', gender: 'girls',
    address: 'Bidholi, 5 Minutes from UPES, Dehradun',
    distanceFromUPES: 0.55, walkTime: 7, price: 5800, priceUnit: 'month',
    phone: '9566008888',
    amenities: ['WiFi', 'Hot Water', 'Female Warden', 'CCTV', 'Parcel Locker System', 'Power Backup', 'Common Room'],
    roomTypes: [
      { type: 'Double Sharing', price: 5800, available: true },
      { type: 'Triple Sharing', price: 4800, available: true }
    ],
    lifestyleScore: 4, rating: 4.2, totalReviews: 33, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Parcel Locker System', '5 Min Walk', 'Safe'],
    description: 'Shubh Shakti stands out for its parcel locker system — girls can receive Zomato, Amazon, or any delivery even when they\'re in class. 5-minute walk to UPES. Female warden on premises.',
    messDetails: { available: true, type: 'veg', mealsPerDay: 3, messRating: 4.0, monthlyMessCharge: 2700, menu: ['Breakfast', 'Lunch', 'Dinner'] },
    coordinates: { lat: 30.4132, lng: 77.9712 },
    mapsUrl: 'https://maps.google.com/?q=30.4132,77.9712',
    campfixRecommendation: { recommend: true, reason: 'Unique parcel locker system for deliveries. Safe, 5-minute walk from campus.', score: 77 }
  },
  {
    name: 'Devi Bhawan Girls PG',
    type: 'pg', gender: 'girls',
    address: 'Bidholi Village, Dehradun',
    distanceFromUPES: 0.75, walkTime: 10, price: 4800, priceUnit: 'month',
    phone: '9677009999',
    amenities: ['WiFi', 'Hot Water', 'CCTV', 'Female Warden', 'Terrace Access'],
    roomTypes: [
      { type: 'Double Sharing', price: 4800, available: true },
      { type: 'Triple Sharing', price: 4000, available: true }
    ],
    lifestyleScore: 3, rating: 3.9, totalReviews: 22, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Terrace Access', 'Budget Girls', 'Female Warden'],
    description: 'Devi Bhawan offers affordable girls accommodation with terrace access for evening relaxation. Female warden on premises. Good for budget-conscious girls who want basic safety standards maintained.',
    messDetails: { available: true, type: 'veg', mealsPerDay: 2, messRating: 3.5, monthlyMessCharge: 2000, menu: ['Lunch', 'Dinner'] },
    coordinates: { lat: 30.4113, lng: 77.9678 },
    mapsUrl: 'https://maps.google.com/?q=30.4113,77.9678',
    campfixRecommendation: { recommend: true, reason: 'Budget-friendly with terrace access. Reliable female warden for security.', score: 66 }
  },
  {
    name: 'Nanda Devi Girls Hostel',
    type: 'hostel', gender: 'girls',
    address: 'Near Bidholi Main Chowk, Dehradun',
    distanceFromUPES: 0.8, walkTime: 10, price: 5500, priceUnit: 'month',
    phone: '9788001100',
    amenities: ['WiFi', 'Hot Water', 'AC', 'Female Warden', 'CCTV', 'Newly Renovated', 'Power Backup', 'Common Room'],
    roomTypes: [
      { type: 'Single', price: 6500, available: true },
      { type: 'Double Sharing', price: 5500, available: true }
    ],
    lifestyleScore: 3, rating: 4.0, totalReviews: 18, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Newly Renovated', 'Fresh Facilities', 'Good Price'],
    description: 'Nanda Devi Girls Hostel was completely renovated in 2024 — new plumbing, new furniture, repainted rooms, and new WiFi infrastructure. The freshest facilities at this price point for girls near UPES.',
    messDetails: { available: true, type: 'veg', mealsPerDay: 3, messRating: 3.8, monthlyMessCharge: 2500, menu: ['Breakfast', 'Lunch', 'Dinner'] },
    coordinates: { lat: 30.4107, lng: 77.9670 },
    mapsUrl: 'https://maps.google.com/?q=30.4107,77.9670',
    campfixRecommendation: { recommend: true, reason: 'Fully renovated in 2024. Freshest facilities at this price range for girls.', score: 69 }
  },

  // ========== MIXED/CO-ED PGs (4) ==========
  {
    name: 'Hive Student Living',
    type: 'pg', gender: 'mixed',
    address: 'Bidholi, 300m from UPES Gate, Dehradun',
    distanceFromUPES: 0.3, walkTime: 4, price: 7500, priceUnit: 'month',
    phone: '9900010001',
    amenities: ['Coffee Bar', '50+ Board Games', 'Weekly Community Events', 'High-Speed WiFi', 'AC', 'Gym', 'CCTV', 'Coworking Space', 'Rooftop Lounge', 'Power Backup'],
    roomTypes: [
      { type: 'Single AC', price: 9000, available: true },
      { type: 'Double Sharing', price: 7500, available: true }
    ],
    lifestyleScore: 5, rating: 4.5, totalReviews: 68, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Social Hub', 'Coffee Bar', 'Community Events', 'Co-ed', '300m from UPES'],
    description: 'Hive Student Living is the social heart of UPES off-campus life. Coffee bar open from 6 AM, 50+ board games in the common room, weekly community events ranging from movie nights to startup pitch sessions. If you want to build a friend group fast, Hive is where you start. Just 300 metres from the UPES gate.',
    messDetails: { available: true, type: 'both', mealsPerDay: 3, messRating: 4.2, monthlyMessCharge: 0, menu: ['Breakfast Buffet', 'Lunch Thali', 'Dinner with Dessert Friday-Sunday'] },
    coordinates: { lat: 30.4138, lng: 77.9703 },
    mapsUrl: 'https://maps.google.com/?q=30.4138,77.9703',
    campfixRecommendation: { recommend: true, reason: 'Best social environment near UPES. Coffee bar, board games, weekly events. 300m from campus. Perfect for outgoing students.', score: 90 }
  },
  {
    name: 'Shivalik Heights PG',
    type: 'pg', gender: 'mixed',
    address: 'Shivalik View Road, Bidholi, Dehradun',
    distanceFromUPES: 0.5, walkTime: 6, price: 7500, priceUnit: 'month',
    phone: '9800020002',
    amenities: ['WiFi', 'Hot Water', 'AC', '4 Meals Daily', 'In-house Gym', 'Rooftop Shivalik View', 'CCTV', 'Power Backup', 'Study Room', 'Parking', 'Dessert with Every Dinner'],
    roomTypes: [
      { type: 'Single AC', price: 9500, available: true },
      { type: 'Double Sharing', price: 7500, available: true },
      { type: 'Triple Sharing', price: 6000, available: true }
    ],
    lifestyleScore: 6, rating: 4.7, totalReviews: 94, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['CAMPFLIX GOLD STANDARD', '4 Meals Daily', 'Shivalik View', 'In-house Gym', 'Dessert with Dinner', 'Best Overall'],
    description: 'Shivalik Heights PG is CAMPFLIX\'s Gold Standard — the single highest-rated accommodation near UPES with a 4.7 student rating. 4 meals a day with dessert every evening, an in-house gym, rooftop with a panoramic Shivalik mountain range view, and management that genuinely cares. This is what campus living should feel like.',
    messDetails: { available: true, type: 'both', mealsPerDay: 4, messRating: 4.6, monthlyMessCharge: 0, menu: ['Morning Tea & Light Breakfast', 'Full Breakfast', 'Lunch - 5 Course', 'Evening Snacks & Tea', 'Dinner with Dessert'] },
    coordinates: { lat: 30.4135, lng: 77.9715 },
    mapsUrl: 'https://maps.google.com/?q=30.4135,77.9715',
    campfixRecommendation: { recommend: true, reason: 'CAMPFLIX GOLD STANDARD. Highest student rating (4.7), 4-meal mess with dessert, Shivalik view, in-house gym. The best overall PG near UPES.', score: 97 }
  },
  {
    name: 'Silver Oak PG',
    type: 'pg', gender: 'mixed',
    address: 'Oak Lane, Bidholi, Dehradun',
    distanceFromUPES: 0.65, walkTime: 8, price: 6300, priceUnit: 'month',
    phone: '9911030003',
    amenities: ['WiFi', 'Hot Water', 'AC', 'Terrace Garden', 'Gym', 'CCTV', 'Power Backup', 'Study Room', 'Common Room'],
    roomTypes: [
      { type: 'Single AC', price: 8000, available: true },
      { type: 'Double Sharing', price: 6300, available: true }
    ],
    lifestyleScore: 5, rating: 4.4, totalReviews: 57, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Best Mid-Range', 'Terrace Garden', 'Gym Included'],
    description: 'Silver Oak PG is the best mid-range option near UPES. Terrace garden with seating, an included gym, and spacious rooms. The sweet spot between budget and premium. Consistently receives excellent reviews for value for money.',
    messDetails: { available: true, type: 'both', mealsPerDay: 3, messRating: 4.1, monthlyMessCharge: 0, menu: ['Breakfast', 'Lunch', 'Dinner'] },
    coordinates: { lat: 30.4124, lng: 77.9698 },
    mapsUrl: 'https://maps.google.com/?q=30.4124,77.9698',
    campfixRecommendation: { recommend: true, reason: 'Best mid-range co-ed PG near UPES. Terrace garden, gym, and excellent value for money.', score: 88 }
  },
  {
    name: 'HostelDekho UPES Coliving',
    type: 'pg', gender: 'mixed',
    address: 'Coliving Lane, Near UPES, Bidholi, Dehradun',
    distanceFromUPES: 0.55, walkTime: 7, price: 7000, priceUnit: 'month',
    phone: '9022040004',
    amenities: ['High-Speed WiFi', 'Hot Water', 'AC', 'Pure Veg Mess', 'CCTV', 'Power Backup', 'Study Lounge', 'Common Room', 'Flexible Room Types'],
    roomTypes: [
      { type: 'Single', price: 9000, available: true },
      { type: 'Double Sharing', price: 7000, available: true },
      { type: 'Triple Sharing', price: 5500, available: true },
      { type: 'Quad Sharing', price: 4500, available: true }
    ],
    lifestyleScore: 4, rating: 5.0, totalReviews: 12, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Perfect Rating', 'Pure Veg', 'All Room Types', 'Coliving'],
    description: 'HostelDekho UPES Coliving has achieved a perfect 5.0 student rating — the only accommodation near UPES to do so. Pure vegetarian mess, all room types from single to quad, and a professional coliving management team. Ideal for students who value community and cleanliness above all.',
    messDetails: { available: true, type: 'veg', mealsPerDay: 3, messRating: 4.4, monthlyMessCharge: 0, menu: ['Healthy Breakfast', 'Dal Chawal Sabzi Roti Lunch', 'Dinner with Sweet'] },
    coordinates: { lat: 30.4127, lng: 77.9702 },
    mapsUrl: 'https://maps.google.com/?q=30.4127,77.9702',
    campfixRecommendation: { recommend: true, reason: 'Perfect 5.0 rating — the only accommodation near UPES to achieve this. Pure veg, all room types available.', score: 86 }
  },

  // ========== FACULTY HOSTELS (2) ==========
  {
    name: 'UPES Faculty Residence Block A',
    type: 'hostel', gender: 'mixed',
    address: 'UPES Campus, Bidholi, Dehradun',
    distanceFromUPES: 0.0, walkTime: 0, price: 8000, priceUnit: 'month',
    phone: '9135792468',
    amenities: ['UPES Gym Access', 'Garden View', 'On-Campus', 'Faculty Community', 'Power Backup', 'CCTV', 'Dedicated Parking'],
    roomTypes: [
      { type: 'Studio', price: 8000, available: true },
      { type: '1 BHK', price: 12000, available: false }
    ],
    lifestyleScore: 4, rating: 4.3, totalReviews: 8, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Faculty Only', 'On-Campus', 'Apply through HR', 'Garden View'],
    description: 'UPES Faculty Residence Block A is the on-campus residential facility for permanent UPES faculty members. Located within the campus itself, faculty get access to the UPES gymnasium, campus library, and dining facilities. Applications must go through the UPES HR department. Not available for student booking.',
    messDetails: { available: false, type: 'veg', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4143, lng: 77.9703 },
    mapsUrl: 'https://maps.google.com/?q=30.4143,77.9703',
    campfixRecommendation: { recommend: true, reason: 'On-campus faculty housing with full campus facilities access. Apply through UPES HR Department.', score: 90 }
  },
  {
    name: 'UPES Guest Faculty Residence Block B',
    type: 'hostel', gender: 'mixed',
    address: 'Near UPES Main Gate, Bidholi, Dehradun',
    distanceFromUPES: 0.05, walkTime: 1, price: 5000, priceUnit: 'month',
    phone: '9246813579',
    amenities: ['Common Kitchen', 'WiFi', 'Power Backup', 'Laundry Facility', 'TV Lounge', 'Near Campus'],
    roomTypes: [
      { type: 'Standard Room', price: 5000, available: true },
      { type: 'Short Stay (per day)', price: 350, available: true }
    ],
    lifestyleScore: 3, rating: 4.0, totalReviews: 5, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Faculty Only', 'Guest Faculty', 'Short Stay Available', 'Near Campus'],
    description: 'UPES Guest Faculty Residence Block B accommodates visiting and guest faculty for short and medium stays. Located just 50 metres from the UPES main gate. Common kitchen available. Short-stay bookings (daily rate) also accepted for visiting lecturers and industry experts.',
    messDetails: { available: false, type: 'veg', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4141, lng: 77.9700 },
    mapsUrl: 'https://maps.google.com/?q=30.4141,77.9700',
    campfixRecommendation: { recommend: true, reason: 'Closest accommodation to UPES campus (50m). Ideal for visiting/guest faculty.', score: 80 }
  },

  // ========== GYMS (12) ==========
  {
    name: 'Planet Fitness Gym Pondha',
    type: 'gym', gender: 'mixed',
    address: 'Pondha Road, Near UPES, Dehradun',
    distanceFromUPES: 0.8, walkTime: 10, price: 700, priceUnit: 'month',
    phone: '9900100200',
    amenities: ['Protein Bar', 'Free Weights 5-50kg', '20 Cardio Machines', 'AC', 'Locker', 'Personal Trainer Available', 'Music System', 'Supplements Store'],
    lifestyleScore: 5, rating: 4.8, totalReviews: 134, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['#1 Gym Near UPES', 'AC', 'Protein Bar', '20 Cardio Machines', 'Best Rating'],
    description: 'Planet Fitness Pondha is the undisputed #1 gym near UPES. With 20 cardio machines, a complete free weight section (5-50kg dumbbells), AC throughout, and an on-site protein bar serving whey shakes, this gym has everything. The equipment is the newest and best maintained of any gym in the area. Rating: 4.8 from 134 UPES students.',
    messDetails: { available: false, type: 'veg', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4111, lng: 77.9668 },
    mapsUrl: 'https://maps.google.com/?q=30.4111,77.9668',
    campfixRecommendation: { recommend: true, reason: 'Rated #1 by UPES students. 20 cardio machines, protein bar, and AC. Best gym value at Rs 700/month.', score: 94 }
  },
  {
    name: 'Iron Temple Gym',
    type: 'gym', gender: 'mixed',
    address: 'Bidholi Chowk, Dehradun',
    distanceFromUPES: 0.7, walkTime: 9, price: 500, priceUnit: 'month',
    phone: '9800200300',
    amenities: ['Powerlifting Platform', '250kg Barbell', 'Dumbbells to 60kg', 'Squat Racks', 'Bench Press Stations'],
    lifestyleScore: 3, rating: 4.2, totalReviews: 47, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Cheapest Gym', 'Powerlifting', 'Heavy Weights', 'Rs 500/month'],
    description: 'Iron Temple is the powerlifter\'s paradise near UPES. Dumbbells go up to 60kg, a dedicated powerlifting platform, and a 250kg barbell setup. No AC, no protein bar, no frills — but the most impressive free weight collection near campus. At Rs 500/month, the cheapest gym in the area.',
    messDetails: { available: false, type: 'veg', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4116, lng: 77.9674 },
    mapsUrl: 'https://maps.google.com/?q=30.4116,77.9674',
    campfixRecommendation: { recommend: true, reason: 'Cheapest gym near UPES (Rs 500/month) with the heaviest weights — dumbbells to 60kg and powerlifting platform.', score: 82 }
  },
  {
    name: 'FitZone 24',
    type: 'gym', gender: 'mixed',
    address: 'Pondha Main Road, Dehradun',
    distanceFromUPES: 0.9, walkTime: 11, price: 900, priceUnit: 'month',
    phone: '9700300400',
    amenities: ['Open 24 Hours', 'Steam Room', 'Personal Trainer', 'AC', 'Cardio Zone', 'Weight Training', 'Locker Room'],
    lifestyleScore: 4, rating: 4.5, totalReviews: 78, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Only 24-Hour Gym', 'Steam Room', 'Personal Trainer', 'Night Workouts'],
    description: 'FitZone 24 is the only 24-hour gym near UPES. Open at 3 AM for exam-week stress relief. Steam room, personal trainer, and the freedom to work out at 2 AM during finals. Perfect for students with irregular schedules or those who prefer training at off-peak hours.',
    messDetails: { available: false, type: 'veg', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4104, lng: 77.9660 },
    mapsUrl: 'https://maps.google.com/?q=30.4104,77.9660',
    campfixRecommendation: { recommend: true, reason: 'Only 24-hour gym near UPES. Steam room and personal trainer. Essential during exam season.', score: 86 }
  },
  {
    name: 'Gym Diet Cafe & Fitness',
    type: 'gym', gender: 'mixed',
    address: 'Bidholi Road, Dehradun',
    distanceFromUPES: 0.6, walkTime: 8, price: 600, priceUnit: 'month',
    phone: '9600400500',
    amenities: ['Nutritionist Tue/Thu', '10-Flavor Protein Shake Bar', 'Weight Training', 'Cardio', 'Diet Plan Service'],
    lifestyleScore: 4, rating: 4.1, totalReviews: 39, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Nutritionist On-Site', 'Protein Shake Bar', '10 Flavors', 'Diet Plans'],
    description: 'Gym Diet Cafe combines fitness with nutrition. A certified nutritionist visits every Tuesday and Thursday for free consultations. The protein shake bar has 10 flavors. Perfect for students who want to pair their workouts with proper nutrition guidance.',
    messDetails: { available: false, type: 'veg', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4119, lng: 77.9681 },
    mapsUrl: 'https://maps.google.com/?q=30.4119,77.9681',
    campfixRecommendation: { recommend: true, reason: 'Only gym near UPES with an on-site nutritionist (Tue/Thu) and a 10-flavor protein shake bar.', score: 76 }
  },
  {
    name: 'Muscle Factory Gym',
    type: 'gym', gender: 'mixed',
    address: 'Near Bidholi, Dehradun',
    distanceFromUPES: 0.8, walkTime: 10, price: 500, priceUnit: 'month',
    phone: '9500500600',
    amenities: ['Weight Training', 'Cardio Machines', 'Basic Equipment'],
    lifestyleScore: 2, rating: 3.8, totalReviews: 24, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Budget Gym', 'Basic', 'Rs 500/month'],
    description: 'Muscle Factory is a basic, no-frills gym for students who just want to lift weights and leave. Functional equipment, basic cardio machines. Nothing special, but reliable at Rs 500/month.',
    messDetails: { available: false, type: 'veg', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4110, lng: 77.9666 },
    mapsUrl: 'https://maps.google.com/?q=30.4110,77.9666',
    campfixRecommendation: { recommend: true, reason: 'Basic but functional at Rs 500/month. Consider Iron Temple for the same price with better weights.', score: 65 }
  },
  {
    name: 'Power Zone Gym',
    type: 'gym', gender: 'mixed',
    address: 'Pondha Road, Dehradun',
    distanceFromUPES: 0.75, walkTime: 10, price: 600, priceUnit: 'month',
    phone: '9400600700',
    amenities: ['8 Treadmills', '6 Exercise Cycles', 'Weight Training', 'Fan Cooling', 'Locker'],
    lifestyleScore: 3, rating: 3.9, totalReviews: 31, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Good Cardio', '8 Treadmills', 'No Wait Time'],
    description: 'Power Zone Gym has the best cardio section for the price — 8 treadmills and 6 cycles means you rarely wait for a machine. Good for cardio-focused students. Weight section is decent but not exceptional.',
    messDetails: { available: false, type: 'veg', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4113, lng: 77.9669 },
    mapsUrl: 'https://maps.google.com/?q=30.4113,77.9669',
    campfixRecommendation: { recommend: true, reason: 'Best cardio section in the area — 8 treadmills and 6 cycles. No queue for machines.', score: 69 }
  },
  {
    name: 'The Fitness Hub',
    type: 'gym', gender: 'mixed',
    address: 'Near UPES Gate 2, Bidholi, Dehradun',
    distanceFromUPES: 0.5, walkTime: 6, price: 700, priceUnit: 'month',
    phone: '9300700800',
    amenities: ['Near Gate 2', 'Beginner Friendly', 'Personal Trainer', 'Weight Training', 'Cardio', 'UPES Alumni Owner'],
    lifestyleScore: 3, rating: 4.0, totalReviews: 42, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Near Gate 2', 'UPES Alumni Owner', 'Beginner Friendly'],
    description: 'The Fitness Hub is owned by a UPES CSE alumnus from the 2019 batch. He understands student schedules and is extremely flexible with payments. Closest gym to UPES Gate 2. Very beginner-friendly environment — trainers are patient and never intimidating.',
    messDetails: { available: false, type: 'veg', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4129, lng: 77.9708 },
    mapsUrl: 'https://maps.google.com/?q=30.4129,77.9708',
    campfixRecommendation: { recommend: true, reason: 'Owned by a UPES alumnus. Closest to Gate 2. Beginner-friendly with patient trainers.', score: 73 }
  },
  {
    name: 'Flex Fitness Pondha',
    type: 'gym', gender: 'mixed',
    address: 'Pondha, Dehradun',
    distanceFromUPES: 0.85, walkTime: 11, price: 650, priceUnit: 'month',
    phone: '9200800900',
    amenities: ['Rooftop Calisthenics Zone', 'Weight Training', 'Cardio', 'Pull-up Bars', 'Parallel Bars'],
    lifestyleScore: 3, rating: 4.0, totalReviews: 29, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Outdoor Rooftop Calisthenics', 'Unique', 'Bodyweight Training'],
    description: 'Flex Fitness has the only outdoor rooftop calisthenics zone near UPES — pull-up bars, parallel bars, gymnastic rings, and suspension trainers. Perfect for students who want to combine bodyweight training with the fresh mountain air of Dehradun.',
    messDetails: { available: false, type: 'veg', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4106, lng: 77.9663 },
    mapsUrl: 'https://maps.google.com/?q=30.4106,77.9663',
    campfixRecommendation: { recommend: true, reason: 'Only gym with an outdoor rooftop calisthenics zone. Great for bodyweight training enthusiasts.', score: 71 }
  },
  {
    name: 'Alpha Gym Bidholi',
    type: 'gym', gender: 'mixed',
    address: 'Bidholi, Dehradun',
    distanceFromUPES: 0.6, walkTime: 8, price: 750, priceUnit: 'month',
    phone: '9100900001',
    amenities: ['Boxing Classes Tue/Thu', 'Boxing Ring', 'Speed Bags', 'Heavy Bags', 'Weight Training', 'Cardio'],
    lifestyleScore: 4, rating: 4.2, totalReviews: 36, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Boxing Classes', 'Tuesday Thursday', 'Combat Sports'],
    description: 'Alpha Gym is the only place near UPES offering structured boxing classes — every Tuesday and Thursday evening. Whether you want to learn boxing for fitness, stress relief, or self-defense, the boxing coach at Alpha has trained students from across Dehradun.',
    messDetails: { available: false, type: 'veg', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4117, lng: 77.9677 },
    mapsUrl: 'https://maps.google.com/?q=30.4117,77.9677',
    campfixRecommendation: { recommend: true, reason: 'Only gym near UPES with boxing classes (Tue/Thu). Great for students interested in combat sports.', score: 75 }
  },
  {
    name: 'CrossFit Pondha',
    type: 'gym', gender: 'mixed',
    address: 'Pondha Road, Near UPES, Dehradun',
    distanceFromUPES: 1.0, walkTime: 13, price: 1200, priceUnit: 'month',
    phone: '9000010002',
    amenities: ['Daily WOD 6AM and 6PM', 'CrossFit Equipment', 'Olympic Rings', 'Rope Climbs', 'Rowing Machines', 'Kettlebells', 'CrossFit Certified Coach'],
    lifestyleScore: 4, rating: 4.4, totalReviews: 31, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Only CrossFit Near UPES', 'Daily WOD', '6AM and 6PM Batches', 'CrossFit Certified'],
    description: 'CrossFit Pondha is the only CrossFit box near UPES. Daily WOD (Workout of the Day) batches at 6 AM and 6 PM with a CrossFit-certified coach. The community aspect of CrossFit is strong here — students who join often find training partners for life.',
    messDetails: { available: false, type: 'veg', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4099, lng: 77.9651 },
    mapsUrl: 'https://maps.google.com/?q=30.4099,77.9651',
    campfixRecommendation: { recommend: true, reason: 'The only CrossFit box near UPES. Daily WOD at 6AM and 6PM. Perfect for high-intensity training lovers.', score: 83 }
  },
  {
    name: 'Shivalik Strength & Conditioning',
    type: 'gym', gender: 'mixed',
    address: 'Shivalik Road, Bidholi, Dehradun',
    distanceFromUPES: 0.9, walkTime: 12, price: 800, priceUnit: 'month',
    phone: '9111020003',
    amenities: ['Sauna Room', 'Competition Barbells', 'Ex-National Athlete Coach', 'Olympic Lifting Platform', 'Power Cages', 'Premium Equipment'],
    lifestyleScore: 4, rating: 4.3, totalReviews: 27, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Sauna Room', 'Ex-National Athlete Coach', 'Competition Barbells', 'Serious Lifters'],
    description: 'Shivalik Strength & Conditioning is where serious lifters go. The head coach is a former national-level weightlifter who coaches technique personally. Sauna room, competition-grade barbells, and Olympic lifting platforms. Not for beginners — for students who want to compete or train seriously.',
    messDetails: { available: false, type: 'veg', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4108, lng: 77.9669 },
    mapsUrl: 'https://maps.google.com/?q=30.4108,77.9669',
    campfixRecommendation: { recommend: true, reason: 'Best coaching near UPES — ex-national athlete coach. Sauna room and competition barbells. For serious athletes.', score: 80 }
  },
  {
    name: 'Doon Wellness Yoga & Fitness',
    type: 'gym', gender: 'mixed',
    address: 'Wellness Lane, Bidholi, Dehradun',
    distanceFromUPES: 0.7, walkTime: 9, price: 550, priceUnit: 'month',
    phone: '9222030004',
    amenities: ['Daily Yoga Classes', 'Meditation Room', 'Zumba Saturdays', 'Female Instructor', 'Stretch Zone', 'Relaxation Area'],
    lifestyleScore: 3, rating: 4.1, totalReviews: 44, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Daily Yoga', 'Meditation', 'Zumba Saturdays', 'Female Instructor', 'Wellness'],
    description: 'Doon Wellness is the wellness-first fitness centre near UPES. Daily yoga classes, dedicated meditation room, and Zumba every Saturday. The female yoga instructor has 15 years of experience and teaches everything from beginner Hatha to advanced Ashtanga. Perfect for students who want mindfulness alongside fitness.',
    messDetails: { available: false, type: 'veg', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4114, lng: 77.9673 },
    mapsUrl: 'https://maps.google.com/?q=30.4114,77.9673',
    campfixRecommendation: { recommend: true, reason: 'Only wellness-focused gym near UPES. Daily yoga, meditation, and Zumba. Great for mental and physical balance.', score: 79 }
  },

  // ========== CAFES (25) ==========
  {
    name: 'Planet Bidholi',
    type: 'cafe', gender: 'mixed',
    address: 'Opposite UPES Main Gate, Bidholi, Dehradun',
    distanceFromUPES: 0.05, walkTime: 1, price: 120, priceUnit: 'meal',
    phone: '9333040005',
    amenities: ['Live Music Saturdays', 'Open Till Midnight Weekends', 'Free WiFi', 'Charging Points', 'Indoor Seating', 'Outdoor Seating'],
    lifestyleScore: 5, rating: 4.7, totalReviews: 189, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['UPES Soul', 'Legendary Pasta', 'Live Music Saturday', 'Open Till Midnight', 'Opposite Gate'],
    description: 'Planet Bidholi is the soul of UPES off-campus life. Located literally opposite the main gate, this is where friendships are formed, heartbreaks are processed, and celebrations happen. The cold coffee and white sauce pasta are legendary. Live music every Saturday night. Open till midnight on weekends.',
    messDetails: { available: false, type: 'veg', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4142, lng: 77.9699 },
    mapsUrl: 'https://maps.google.com/?q=30.4142,77.9699',
    campfixRecommendation: { recommend: true, reason: 'The UPES soul cafe. Opposite the main gate, legendary food, live music Saturdays, open till midnight.', score: 95 }
  },
  {
    name: 'Maggi Tree Spot (Sharma Ji)',
    type: 'cafe', gender: 'mixed',
    address: 'Under the Banyan Tree, Near UPES Gate, Bidholi',
    distanceFromUPES: 0.1, walkTime: 1, price: 35, priceUnit: 'meal',
    phone: '9444050006',
    amenities: ['Open 6AM to Midnight', 'Chai Rs 10', '8 Maggi Variants', 'Open Air Seating'],
    lifestyleScore: 5, rating: 4.9, totalReviews: 312, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Most Loved', '8 Maggi Variants', 'Chai Rs 10', 'Open 6AM to Midnight', 'UPES Institution'],
    description: "Sharma Ji's Maggi Tree Spot is arguably the most beloved eating spot in all of UPES Bidholi. Operating for 11 years under the same banyan tree, Sharma Ji serves 8 different maggi variants, chai at Rs 10, and egg rolls. Open from 6 AM till midnight every day. The highest rated eatery near UPES with 312 reviews.",
    messDetails: { available: false, type: 'both', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4144, lng: 77.9701 },
    mapsUrl: 'https://maps.google.com/?q=30.4144,77.9701',
    campfixRecommendation: { recommend: true, reason: 'The most beloved food spot near UPES. 312 reviews, 4.9 rating, 8 maggi variants. A UPES institution.', score: 98 }
  },
  {
    name: 'Cafe Tif',
    type: 'cafe', gender: 'mixed',
    address: 'Bidholi Road, Dehradun',
    distanceFromUPES: 0.3, walkTime: 4, price: 80, priceUnit: 'meal',
    phone: '9555060007',
    amenities: ['Best Thali', 'South Indian Sunday', 'AC Seating', 'Fast Service'],
    lifestyleScore: 3, rating: 4.4, totalReviews: 98, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Best Thali', 'South Indian Sunday', 'Affordable', 'Value Meals'],
    description: 'Cafe Tif serves the best thali near UPES at Rs 70-90. On Sundays, they switch to a special South Indian menu — idli, dosa, sambar, and filter coffee. Fast service makes it popular for quick lunch breaks between lectures.',
    messDetails: { available: false, type: 'veg', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4136, lng: 77.9696 },
    mapsUrl: 'https://maps.google.com/?q=30.4136,77.9696',
    campfixRecommendation: { recommend: true, reason: 'Best thali near UPES (Rs 70-90). South Indian specials on Sunday. Great value for daily meals.', score: 88 }
  },
  {
    name: 'Ananya Parantha Point',
    type: 'cafe', gender: 'mixed',
    address: 'Near UPES, Bidholi, Dehradun',
    distanceFromUPES: 0.2, walkTime: 3, price: 60, priceUnit: 'meal',
    phone: '9666070008',
    amenities: ['Opens 6:30AM', '15 Parantha Types', 'Sweet Lassi', 'Quick Service'],
    lifestyleScore: 4, rating: 4.6, totalReviews: 143, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['15 Parantha Types', 'Opens 6:30AM', 'Legendary Lassi', 'Early Breakfast'],
    description: "Ananya Parantha Point opens at 6:30 AM — earlier than any other eatery near UPES — and serves 15 types of stuffed paranthas. The sweet lassi at Rs 30 has its own legendary status. Perfect for early morning classes when the campus canteen hasn't opened yet.",
    messDetails: { available: false, type: 'veg', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4140, lng: 77.9698 },
    mapsUrl: 'https://maps.google.com/?q=30.4140,77.9698',
    campfixRecommendation: { recommend: true, reason: '15 parantha types, opens 6:30AM, legendary sweet lassi. The best breakfast spot near UPES.', score: 93 }
  },
  {
    name: 'Srishti Cafe',
    type: 'cafe', gender: 'mixed',
    address: 'Near Bidholi Chowk, Dehradun',
    distanceFromUPES: 0.4, walkTime: 5, price: 100, priceUnit: 'meal',
    phone: '9777080009',
    amenities: ['Charging at Every Table', 'Strong WiFi', 'AC', 'Study-Friendly', 'Long Hours'],
    lifestyleScore: 4, rating: 4.5, totalReviews: 76, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Best Study Cafe', 'Charging at Every Table', 'Strong WiFi', 'AC', 'Exam Season Favourite'],
    description: "Srishti Cafe is the study cafe near UPES. Every table has a charging point, the WiFi is strong enough for video conferencing, and the AC keeps you focused even in summer. During exam season, Srishti becomes the overflow library for UPES students. The staff never rushes you even if you've been there for 4 hours.",
    messDetails: { available: false, type: 'veg', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4133, lng: 77.9693 },
    mapsUrl: 'https://maps.google.com/?q=30.4133,77.9693',
    campfixRecommendation: { recommend: true, reason: 'The best study cafe near UPES. Charging at every table, strong WiFi, AC, and no time pressure.', score: 87 }
  },
  {
    name: 'Brotherhood Cafe',
    type: 'cafe', gender: 'mixed',
    address: 'Pondha Road, Dehradun',
    distanceFromUPES: 0.5, walkTime: 7, price: 150, priceUnit: 'meal',
    phone: '9888090010',
    amenities: ['Pool Table', 'Live Sports Screening', 'Group Seating 20+', 'Large TV Screens', 'Gaming Setup'],
    lifestyleScore: 4, rating: 4.5, totalReviews: 112, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Pool Table', 'Live Sports', 'Group Hangout', 'IPL Screenings', 'Sports Bar Vibe'],
    description: 'Brotherhood Cafe is where UPES students go to watch sports. Multiple large screens, pool table, and seating for 20+ in a group. During IPL and football seasons, you need to book your spot in advance. The sports bar vibe is unmatched near campus.',
    messDetails: { available: false, type: 'both', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4131, lng: 77.9707 },
    mapsUrl: 'https://maps.google.com/?q=30.4131,77.9707',
    campfixRecommendation: { recommend: true, reason: 'Best group hangout spot near UPES. Pool table, live sports screening, group seating for 20+.', score: 91 }
  },
  {
    name: 'Roopali Garden Restaurant',
    type: 'cafe', gender: 'mixed',
    address: 'Garden Road, Bidholi, Dehradun',
    distanceFromUPES: 0.6, walkTime: 8, price: 200, priceUnit: 'meal',
    phone: '9999100011',
    amenities: ['Garden Seating', 'Private Dining Rooms', 'AC Indoor', 'Family Friendly', 'Birthday Celebrations'],
    lifestyleScore: 3, rating: 4.3, totalReviews: 67, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Parent Visit Favourite', 'Garden Seating', 'Private Rooms', 'Special Occasions'],
    description: "Roopali Garden Restaurant is where UPES students take their parents when they visit. Garden seating, private dining rooms, and an extensive multi-cuisine menu. Slightly pricier than other options, but the experience justifies it for special occasions.",
    messDetails: { available: false, type: 'both', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4126, lng: 77.9694 },
    mapsUrl: 'https://maps.google.com/?q=30.4126,77.9694',
    campfixRecommendation: { recommend: true, reason: 'Best restaurant for parent visits and special occasions. Garden seating and private dining rooms.', score: 78 }
  },
  {
    name: 'Negi Ji Restaurant',
    type: 'cafe', gender: 'mixed',
    address: 'Hidden Lane, Bidholi Village, Dehradun',
    distanceFromUPES: 0.7, walkTime: 9, price: 70, priceUnit: 'meal',
    phone: '9110110012',
    amenities: ['Authentic Pahadi Food', 'Home Cooked', 'Hidden Gem', 'Small & Intimate'],
    lifestyleScore: 3, rating: 4.6, totalReviews: 58, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Hidden Gem', 'Authentic Pahadi Food', 'Aloo ke Gutke', 'Chainsoo Dal', 'Jhangora Kheer'],
    description: "Negi Ji's is the hidden gem of Bidholi. Tucked in a small lane that most students walk past without noticing, Negi Ji serves authentic Pahadi cuisine — aloo ke gutke, chainsoo dal, and jhangora kheer. The only place near UPES to try real Garhwali food. Worth the extra minute to find it.",
    messDetails: { available: false, type: 'veg', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4116, lng: 77.9680 },
    mapsUrl: 'https://maps.google.com/?q=30.4116,77.9680',
    campfixRecommendation: { recommend: true, reason: 'Hidden gem serving authentic Pahadi food. Only place near UPES for real Garhwali cuisine.', score: 89 }
  },
  {
    name: 'BR 22 Cafe',
    type: 'cafe', gender: 'mixed',
    address: 'Bidholi Road, Dehradun',
    distanceFromUPES: 0.35, walkTime: 4, price: 120, priceUnit: 'meal',
    phone: '9220120013',
    amenities: ['Instagram Worthy', 'Best Waffles', 'Open Late Weekends', 'Aesthetic Decor', 'Dessert Specials'],
    lifestyleScore: 4, rating: 4.4, totalReviews: 88, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Instagram Worthy', 'Best Waffles', 'Aesthetic', 'Late Night'],
    description: 'BR 22 Cafe is the most Instagram-worthy spot near UPES. Neon signs, carefully curated aesthetics, and the best waffles within 5 km. The Nutella waffle with vanilla ice cream has been photographed approximately 10,000 times by UPES students. Open late on weekends.',
    messDetails: { available: false, type: 'veg', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4137, lng: 77.9697 },
    mapsUrl: 'https://maps.google.com/?q=30.4137,77.9697',
    campfixRecommendation: { recommend: true, reason: 'Most Instagram-worthy cafe near UPES. Best waffles in the area. Great for celebrations and photos.', score: 85 }
  },
  {
    name: 'Pizza Dilite Bidholi',
    type: 'cafe', gender: 'mixed',
    address: 'Bidholi, Dehradun',
    distanceFromUPES: 0.5, walkTime: 7, price: 180, priceUnit: 'meal',
    phone: '9330130014',
    amenities: ['Home Delivery 2km', 'Customizable Pizzas', 'Fast Delivery'],
    lifestyleScore: 2, rating: 4.0, totalReviews: 44, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Home Delivery', '2km Radius', 'Pizza'],
    description: 'Pizza Dilite delivers within a 2km radius of UPES — making it one of the few restaurants that reaches most hostels. Customizable pizzas, pasta, and garlic bread. Good for lazy hostel evenings when no one wants to step out.',
    messDetails: { available: false, type: 'veg', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4130, lng: 77.9706 },
    mapsUrl: 'https://maps.google.com/?q=30.4130,77.9706',
    campfixRecommendation: { recommend: true, reason: 'Delivers to hostels within 2km of UPES. Good for rainy days or exam nights.', score: 74 }
  },
  {
    name: 'Tandoori Night Cafe',
    type: 'cafe', gender: 'mixed',
    address: 'Near Bidholi Chowk, Dehradun',
    distanceFromUPES: 0.4, walkTime: 5, price: 130, priceUnit: 'meal',
    phone: '9440140015',
    amenities: ['Open Till 1AM', 'Seekh Kebab', 'Paneer Tikka', 'Tandoor Cooking', 'Outdoor Seating'],
    lifestyleScore: 4, rating: 4.4, totalReviews: 101, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Open Till 1AM', 'Late Night King', 'Seekh Kebab', 'Paneer Tikka', 'Tandoori'],
    description: "Tandoori Night Cafe is the late-night king near UPES. Open till 1 AM every day, serving fresh seekh kebab, paneer tikka, and tandoori roti hot off the tandoor. The smoke from the clay oven is visible from the road at midnight. For late-night hunger after long study sessions.",
    messDetails: { available: false, type: 'both', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4134, lng: 77.9692 },
    mapsUrl: 'https://maps.google.com/?q=30.4134,77.9692',
    campfixRecommendation: { recommend: true, reason: 'Open till 1 AM. Best tandoori food near UPES. Perfect for late-night hunger pangs.', score: 84 }
  },
  {
    name: 'Kinshu Fast Food Corner',
    type: 'cafe', gender: 'mixed',
    address: 'Bidholi, Dehradun',
    distanceFromUPES: 0.25, walkTime: 3, price: 60, priceUnit: 'meal',
    phone: '9550150016',
    amenities: ['Best Momos', 'All Types of Momos', 'Quick Service', 'Affordable'],
    lifestyleScore: 3, rating: 4.3, totalReviews: 78, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Best Momos Near UPES', 'All Momo Types', 'Quick', 'Budget'],
    description: "Kinshu Fast Food Corner makes the best momos near UPES — steamed, fried, pan-fried, soup, and tandoori varieties. The chili chutney is fiery and legendary. Extremely quick service — momos ready in 5 minutes. The most popular quick snack spot near campus.",
    messDetails: { available: false, type: 'both', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4139, lng: 77.9700 },
    mapsUrl: 'https://maps.google.com/?q=30.4139,77.9700',
    campfixRecommendation: { recommend: true, reason: 'Best momos near UPES. All varieties, fiery chutney, and served in 5 minutes.', score: 77 }
  },
  {
    name: 'Appetite Kathi Rolls',
    type: 'cafe', gender: 'mixed',
    address: 'Near UPES Gate, Bidholi, Dehradun',
    distanceFromUPES: 0.15, walkTime: 2, price: 70, priceUnit: 'meal',
    phone: '9660160017',
    amenities: ['8 Roll Types', '5-Minute Service', 'Quick Lunch', 'Pocket Friendly'],
    lifestyleScore: 3, rating: 4.2, totalReviews: 66, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['8 Roll Types', '5-Minute Service', 'Quick Lunch', 'Close to Gate'],
    description: 'Appetite Kathi Rolls serves 8 different kathi roll varieties — egg, paneer, chicken, mixed veg — all in under 5 minutes. Located just 2 minutes from the UPES gate, perfect for a quick lunch between lecture slots when you have 20 minutes.',
    messDetails: { available: false, type: 'both', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4143, lng: 77.9697 },
    mapsUrl: 'https://maps.google.com/?q=30.4143,77.9697',
    campfixRecommendation: { recommend: true, reason: '8 roll varieties, 5-minute service, 2 minutes from UPES gate. Best quick lunch option.', score: 75 }
  },
  {
    name: 'Foody Grooves Maggi Point',
    type: 'cafe', gender: 'mixed',
    address: 'Bidholi, Dehradun',
    distanceFromUPES: 0.3, walkTime: 4, price: 45, priceUnit: 'meal',
    phone: '9770170018',
    amenities: ['Open 8PM to 3AM ONLY', 'Night Owl Spot', 'Budget Prices', 'Late Night Specials'],
    lifestyleScore: 4, rating: 4.3, totalReviews: 54, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Open 8PM to 3AM Only', 'Night Owl Spot', 'Budget', 'Late Night'],
    description: 'Foody Grooves is the most unusual eatery near UPES — it only opens at 8 PM and closes at 3 AM. Run by a UPES student from the final year batch, it serves late-night maggi, instant noodles, and chai specials at extremely affordable prices. Has become a ritual for students returning from late-night study sessions.',
    messDetails: { available: false, type: 'veg', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4136, lng: 77.9695 },
    mapsUrl: 'https://maps.google.com/?q=30.4136,77.9695',
    campfixRecommendation: { recommend: true, reason: 'Only open 8PM-3AM. A beloved late-night institution for UPES students. Budget prices and great atmosphere.', score: 80 }
  },
  {
    name: 'Isquare Restaurant',
    type: 'cafe', gender: 'mixed',
    address: 'Bidholi Road, Dehradun',
    distanceFromUPES: 0.45, walkTime: 6, price: 150, priceUnit: 'meal',
    phone: '9880180019',
    amenities: ['Multi-Cuisine', 'AC Seating', 'Family Friendly', 'Group Bookings'],
    lifestyleScore: 3, rating: 4.1, totalReviews: 49, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Multi-Cuisine', 'AC', 'Good for Groups'],
    description: 'Isquare offers a multi-cuisine menu in an AC environment — Chinese, Indian, Continental, and Italian options. Good for group dinners when the whole hostel floor wants to eat out together.',
    messDetails: { available: false, type: 'both', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4133, lng: 77.9691 },
    mapsUrl: 'https://maps.google.com/?q=30.4133,77.9691',
    campfixRecommendation: { recommend: true, reason: 'Multi-cuisine AC restaurant good for group dinners. Reliable and consistently decent food.', score: 76 }
  },
  {
    name: 'Maal & Chooz Cafe',
    type: 'cafe', gender: 'mixed',
    address: 'Bidholi, Dehradun',
    distanceFromUPES: 0.5, walkTime: 7, price: 110, priceUnit: 'meal',
    phone: '9990190020',
    amenities: ['Cheese Burst Burgers', '12 Burger Varieties', 'Shakes', 'Fries'],
    lifestyleScore: 3, rating: 4.2, totalReviews: 58, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Cheese Burst Famous', '12 Burger Varieties', 'Best Shakes'],
    description: 'Maal & Chooz Cafe is known for one thing: cheese burst burgers. 12 varieties, all overflowing with cheese. Pairs perfectly with thick shakes. A guilty pleasure spot for UPES students craving something indulgent.',
    messDetails: { available: false, type: 'both', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4128, lng: 77.9704 },
    mapsUrl: 'https://maps.google.com/?q=30.4128,77.9704',
    campfixRecommendation: { recommend: true, reason: 'Best cheese burst burgers near UPES. 12 varieties. A must-try guilty pleasure.', score: 72 }
  },
  {
    name: 'Cafe Forkfull',
    type: 'cafe', gender: 'mixed',
    address: 'Near Bidholi, Dehradun',
    distanceFromUPES: 0.6, walkTime: 8, price: 140, priceUnit: 'meal',
    phone: '9110200021',
    amenities: ['Best Continental Brunch', 'Avocado Toast', 'Eggs Benedict', 'French Press Coffee', 'Weekend Brunch Special'],
    lifestyleScore: 4, rating: 4.3, totalReviews: 42, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Best Brunch', 'Avocado Toast', 'Eggs Benedict', 'French Press', 'Continental'],
    description: 'Cafe Forkfull is the cafe that surprised everyone — avocado toast, eggs benedict, and French press coffee within walking distance of UPES. Their weekend brunch menu is updated every Saturday. The place for students who want something beyond dal-roti on a Sunday morning.',
    messDetails: { available: false, type: 'both', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4122, lng: 77.9691 },
    mapsUrl: 'https://maps.google.com/?q=30.4122,77.9691',
    campfixRecommendation: { recommend: true, reason: 'Best continental brunch near UPES. Avocado toast, eggs benedict, French press. Worth the walk.', score: 79 }
  },
  {
    name: 'Uniyal Food Corner',
    type: 'cafe', gender: 'mixed',
    address: 'Bidholi Village, Dehradun',
    distanceFromUPES: 0.65, walkTime: 8, price: 65, priceUnit: 'meal',
    phone: '9220210022',
    amenities: ['Authentic Garhwali', 'Home Cooked', 'Traditional Recipes'],
    lifestyleScore: 3, rating: 4.1, totalReviews: 33, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Authentic Garhwali', 'Bhatt Dal', 'Jhangora Kheer', 'Traditional'],
    description: "Uniyal Food Corner is run by a Garhwali family who has been cooking traditional recipes for 20 years. Bhatt dal, jhangora kheer, and aloo ke gutke served fresh daily. One of only two places near UPES to try genuine Uttarakhand cuisine.",
    messDetails: { available: false, type: 'veg', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4115, lng: 77.9679 },
    mapsUrl: 'https://maps.google.com/?q=30.4115,77.9679',
    campfixRecommendation: { recommend: true, reason: 'Authentic Garhwali cuisine. Bhatt dal and jhangora kheer. A culinary experience unique to Dehradun.', score: 70 }
  },
  {
    name: 'New Taste of India (NTI)',
    type: 'cafe', gender: 'mixed',
    address: 'Pondha Road, Dehradun',
    distanceFromUPES: 0.5, walkTime: 7, price: 110, priceUnit: 'meal',
    phone: '9330220023',
    amenities: ['Rotating Regional Cuisines', 'South Indian Monday', 'Bengali Thursday', 'Gujarati Saturday'],
    lifestyleScore: 3, rating: 4.1, totalReviews: 47, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Rotating Cuisines', 'Regional Food', 'Weekly Menu', 'Unique Concept'],
    description: 'New Taste of India (NTI) changes its entire menu by day of the week — South Indian on Mondays, Bengali on Thursdays, Gujarati on Saturdays, and other regional cuisines on other days. For students from different parts of India, this is a weekly taste of home.',
    messDetails: { available: false, type: 'veg', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4129, lng: 77.9705 },
    mapsUrl: 'https://maps.google.com/?q=30.4129,77.9705',
    campfixRecommendation: { recommend: true, reason: 'Unique rotating regional cuisine concept. A different Indian cuisine every day of the week.', score: 72 }
  },
  {
    name: 'Deepak Cafe',
    type: 'cafe', gender: 'mixed',
    address: 'Bidholi, Dehradun',
    distanceFromUPES: 0.35, walkTime: 5, price: 50, priceUnit: 'meal',
    phone: '9440230024',
    amenities: ['Cheapest Meals', 'Dal Rice Rs 35', 'Chai Rs 8'],
    lifestyleScore: 2, rating: 3.8, totalReviews: 41, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Cheapest Sit-Down', 'Dal Rice Rs 35', 'Chai Rs 8', 'Budget Meals'],
    description: 'Deepak Cafe is where budget runs out. Dal-chawal for Rs 35, chai for Rs 8, egg curry for Rs 45. Basic, no-nonsense meals at prices that keep students going through the toughest financial months of the semester.',
    messDetails: { available: false, type: 'veg', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4137, lng: 77.9694 },
    mapsUrl: 'https://maps.google.com/?q=30.4137,77.9694',
    campfixRecommendation: { recommend: true, reason: 'Cheapest sit-down meals near UPES. Dal-rice at Rs 35. Life-saver during tight budget months.', score: 62 }
  },
  {
    name: 'Aadishree Restaurant',
    type: 'cafe', gender: 'mixed',
    address: 'Near Bidholi, Dehradun',
    distanceFromUPES: 0.55, walkTime: 7, price: 90, priceUnit: 'meal',
    phone: '9550240025',
    amenities: ['Full Thali', 'Unlimited Roti', 'Home Style'],
    lifestyleScore: 2, rating: 4.0, totalReviews: 35, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Full Thali Rs 90', 'Unlimited Roti', 'Home Style'],
    description: 'Aadishree serves a complete thali at Rs 90 with unlimited roti — dal, sabzi, rice, and a small dessert. Honest, filling, home-style North Indian food for students who want a complete meal at a fair price.',
    messDetails: { available: false, type: 'veg', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4125, lng: 77.9700 },
    mapsUrl: 'https://maps.google.com/?q=30.4125,77.9700',
    campfixRecommendation: { recommend: true, reason: 'Full thali with unlimited roti for Rs 90. Filling and honest value.', score: 71 }
  },
  {
    name: 'Aroma Restaurant',
    type: 'cafe', gender: 'mixed',
    address: 'Pondha, Dehradun',
    distanceFromUPES: 0.7, walkTime: 9, price: 100, priceUnit: 'meal',
    phone: '9660250026',
    amenities: ['Best Biryani', 'Dum Cooking', 'Clay Pot Biryani', 'Takeaway Available'],
    lifestyleScore: 3, rating: 4.1, totalReviews: 62, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Best Biryani', 'Dum Cooking', 'Clay Pot', 'Takeaway'],
    description: 'Aroma Restaurant makes the best biryani near UPES, cooked in the traditional dum style in sealed clay pots. Both veg and chicken biryani available. The aroma genuinely reaches the street — that is how you know you are close.',
    messDetails: { available: false, type: 'both', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4109, lng: 77.9667 },
    mapsUrl: 'https://maps.google.com/?q=30.4109,77.9667',
    campfixRecommendation: { recommend: true, reason: 'Best biryani near UPES. Traditional dum cooking in clay pots. A must-try.', score: 70 }
  },
  {
    name: 'Silver Spoonz Restaurant',
    type: 'cafe', gender: 'mixed',
    address: 'Bidholi Road, Dehradun',
    distanceFromUPES: 0.6, walkTime: 8, price: 160, priceUnit: 'meal',
    phone: '9770260027',
    amenities: ['Transparent Kitchen', 'Hygiene Focused', 'AC', 'Clean Environment'],
    lifestyleScore: 3, rating: 4.2, totalReviews: 38, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Transparent Kitchen', 'Hygiene', 'AC', 'Watch Your Food Cook'],
    description: 'Silver Spoonz features a transparent kitchen — you can watch your food being cooked from your seat. This hygiene-first approach has earned it loyal customers among health-conscious UPES students. Clean, AC environment.',
    messDetails: { available: false, type: 'both', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4123, lng: 77.9693 },
    mapsUrl: 'https://maps.google.com/?q=30.4123,77.9693',
    campfixRecommendation: { recommend: true, reason: 'Transparent kitchen — watch your food cook. Best hygiene standards near UPES.', score: 73 }
  },
  {
    name: 'Kalpvriksh Restaurant',
    type: 'cafe', gender: 'mixed',
    address: 'Bidholi Village Road, Dehradun',
    distanceFromUPES: 0.75, walkTime: 10, price: 130, priceUnit: 'meal',
    phone: '9880270028',
    amenities: ['Uttarakhand Cuisine', 'Kafuli', 'Bhatt ki Churkani', 'Traditional'],
    lifestyleScore: 3, rating: 4.0, totalReviews: 29, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Uttarakhand Cuisine', 'Kafuli', 'Bhatt ki Churkani', 'Local Specialties'],
    description: 'Kalpvriksh specializes in Uttarakhand cuisine with dishes like kafuli (a green leafy curry), bhatt ki churkani (black soybean curry), and other traditional Garhwali preparations. A culinary exploration of the region you are studying in.',
    messDetails: { available: false, type: 'veg', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4112, lng: 77.9676 },
    mapsUrl: 'https://maps.google.com/?q=30.4112,77.9676',
    campfixRecommendation: { recommend: true, reason: 'Authentic Uttarakhand cuisine. Kafuli and bhatt ki churkani. Explore local flavors of Dehradun.', score: 71 }
  },
  {
    name: 'Green Chilly Fast Food',
    type: 'cafe', gender: 'mixed',
    address: 'Bidholi, Dehradun',
    distanceFromUPES: 0.3, walkTime: 4, price: 75, priceUnit: 'meal',
    phone: '9990280029',
    amenities: ['Quick Chinese', 'Noodles', 'Fried Rice', 'Fast Service'],
    lifestyleScore: 2, rating: 3.8, totalReviews: 32, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Quick Chinese', 'Noodles', 'Fried Rice', 'Budget'],
    description: 'Green Chilly is the go-to for quick Chinese food near UPES. Noodles, fried rice, Manchurian — all ready in 10 minutes. Not the most authentic Chinese, but reliable, quick, and affordable.',
    messDetails: { available: false, type: 'veg', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4138, lng: 77.9695 },
    mapsUrl: 'https://maps.google.com/?q=30.4138,77.9695',
    campfixRecommendation: { recommend: true, reason: 'Quick Chinese food near UPES. Reliable noodles and fried rice at budget prices.', score: 63 }
  },

  // ========== LAUNDRY (6) ==========
  {
    name: 'SpinClean Laundry',
    type: 'laundry', gender: 'mixed',
    address: 'Near UPES Gate 1, Bidholi, Dehradun',
    distanceFromUPES: 0.3, walkTime: 4, price: 12, priceUnit: 'piece',
    phone: '9001001001',
    amenities: ['Express 24hr Turnaround', 'Hostel Pickup via WhatsApp', 'Monthly Plan Rs 500', 'Folding Included', 'Dry Cleaning Available'],
    lifestyleScore: 4, rating: 4.5, totalReviews: 89, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Express 24hr', 'Hostel Pickup', 'Monthly Plan Rs 500', 'WhatsApp Ordering'],
    description: 'SpinClean is the most complete laundry service near UPES. WhatsApp-based hostel pickup, express 24-hour turnaround, and a monthly unlimited plan at Rs 500. Just message them on WhatsApp and your laundry is picked up from your hostel door.',
    messDetails: { available: false, type: 'veg', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4139, lng: 77.9702 },
    mapsUrl: 'https://maps.google.com/?q=30.4139,77.9702',
    campfixRecommendation: { recommend: true, reason: 'Best laundry service near UPES. WhatsApp pickup, 24hr express, monthly plan Rs 500. Highly recommended.', score: 88 }
  },
  {
    name: 'Quick Wash Bidholi',
    type: 'laundry', gender: 'mixed',
    address: 'Bidholi, Dehradun',
    distanceFromUPES: 0.4, walkTime: 5, price: 10, priceUnit: 'piece',
    phone: '9002002002',
    amenities: ['Cheapest Laundry', 'Self-Service Machines Rs 30/Load', 'Walk-in Available'],
    lifestyleScore: 2, rating: 4.0, totalReviews: 44, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Cheapest', 'Self-Service', 'Rs 10/Piece', 'Walk-in'],
    description: 'Quick Wash is the cheapest laundry option near UPES at Rs 10/piece. Self-service machines available at Rs 30/load if you prefer to do it yourself. No pickup service, but unbeatable on price.',
    messDetails: { available: false, type: 'veg', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4134, lng: 77.9698 },
    mapsUrl: 'https://maps.google.com/?q=30.4134,77.9698',
    campfixRecommendation: { recommend: true, reason: 'Cheapest laundry near UPES. Self-service machines at Rs 30/load.', score: 70 }
  },
  {
    name: 'Campus Fresh Laundry',
    type: 'laundry', gender: 'mixed',
    address: 'Near UPES, Bidholi, Dehradun',
    distanceFromUPES: 0.25, walkTime: 3, price: 15, priceUnit: 'piece',
    phone: '9003003003',
    amenities: ['Premium 12hr Express', 'Shoe Cleaning', 'Fragrance Options', 'Folding & Ironing', 'Special Fabric Care'],
    lifestyleScore: 4, rating: 4.4, totalReviews: 67, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Premium 12hr Express', 'Shoe Cleaning', 'Fragrance Options', 'Best Quality'],
    description: 'Campus Fresh is the premium laundry experience near UPES. 12-hour express turnaround, shoe cleaning service, choice of fragrance (fresh linen, lavender, or citrus), and special care for delicate fabrics. Your clothes come back looking fresh from a store.',
    messDetails: { available: false, type: 'veg', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4141, lng: 77.9704 },
    mapsUrl: 'https://maps.google.com/?q=30.4141,77.9704',
    campfixRecommendation: { recommend: true, reason: 'Premium laundry with 12hr express, shoe cleaning, and fragrance options. Best quality near UPES.', score: 83 }
  },
  {
    name: 'Washhouse Pondha',
    type: 'laundry', gender: 'mixed',
    address: 'Pondha, Dehradun',
    distanceFromUPES: 0.7, walkTime: 9, price: 12, priceUnit: 'piece',
    phone: '9004004004',
    amenities: ['Bulk Discounts', 'Weekly Unlimited Rs 400', 'Large Capacity Machines'],
    lifestyleScore: 2, rating: 4.1, totalReviews: 38, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Bulk Discounts', 'Weekly Unlimited Rs 400', 'Large Machines'],
    description: 'Washhouse Pondha specializes in bulk laundry — they have the largest capacity machines near UPES. Weekly unlimited plan at Rs 400. Perfect for students who accumulate a week\'s worth of laundry.',
    messDetails: { available: false, type: 'veg', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4107, lng: 77.9664 },
    mapsUrl: 'https://maps.google.com/?q=30.4107,77.9664',
    campfixRecommendation: { recommend: true, reason: 'Best for bulk laundry. Weekly unlimited plan at Rs 400. Large capacity machines.', score: 74 }
  },
  {
    name: 'Express Clean Bidholi',
    type: 'laundry', gender: 'mixed',
    address: 'Bidholi, Dehradun',
    distanceFromUPES: 0.5, walkTime: 6, price: 14, priceUnit: 'piece',
    phone: '9005005005',
    amenities: ['Leather Care', 'Specialty Items', 'Blazers', 'Sarees', 'Formal Wear'],
    lifestyleScore: 3, rating: 4.2, totalReviews: 29, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['Leather Care', 'Formal Wear', 'Blazers', 'Sarees', 'Specialty Cleaning'],
    description: 'Express Clean specializes in what other laundry services cannot handle — leather jackets, formal blazers, sarees, and delicate specialty fabrics. For placement season when your formals need professional cleaning.',
    messDetails: { available: false, type: 'veg', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4130, lng: 77.9707 },
    mapsUrl: 'https://maps.google.com/?q=30.4130,77.9707',
    campfixRecommendation: { recommend: true, reason: 'Specializes in leather, blazers, and sarees. Essential for placement season formal wear care.', score: 71 }
  },
  {
    name: 'DhoFresh Laundry App',
    type: 'laundry', gender: 'mixed',
    address: 'App-Based, Dehradun (Pickup Anywhere within 2km)',
    distanceFromUPES: 0.0, walkTime: 0, price: 13, priceUnit: 'piece',
    phone: '9006006006',
    amenities: ['App-Based Ordering', 'GPS Tracking', 'Pickup Anywhere within 2km', '48hr Turnaround', 'Quality Guarantee'],
    lifestyleScore: 4, rating: 4.3, totalReviews: 52, isAvailable: true, status: 'approved', isVerified: true,
    tags: ['App-Based', 'GPS Tracking', 'Pickup Anywhere', '2km Radius', 'Tech-Forward'],
    description: 'DhoFresh is the tech-forward laundry service near UPES. App-based ordering, real-time GPS tracking of your laundry, and pickup from anywhere within a 2km radius of UPES. Track your clothes like a food delivery order.',
    messDetails: { available: false, type: 'veg', mealsPerDay: 0, messRating: 0, monthlyMessCharge: 0, menu: [] },
    coordinates: { lat: 30.4143, lng: 77.9703 },
    mapsUrl: 'https://maps.google.com/?q=30.4143,77.9703',
    campfixRecommendation: { recommend: true, reason: 'App-based laundry with GPS tracking. Pickup from anywhere within 2km of UPES. Most convenient option.', score: 87 }
  }
];

const events = [
  { title: 'Petrofest 2025', description: 'Annual flagship festival of UPES School of Engineering. Technical competitions, workshops, and the biggest cultural night of the year.', category: 'Festival', date: new Date('2025-09-15'), color: '#c9a84c', isImportant: true },
  { title: 'Placement Drive — Deloitte', description: 'Deloitte is visiting campus for placements. CSE, IT, and Data Science students eligible. CGPA 7.0+ required.', category: 'Placement', date: new Date('2025-07-20'), color: '#22c55e', isImportant: true },
  { title: 'Sports Week 2025', description: 'Annual UPES sports week with competitions in cricket, basketball, football, badminton, and athletics.', category: 'Sports', date: new Date('2025-08-01'), color: '#3b82f6', isImportant: false },
  { title: 'Mess Fee Deadline', description: 'Last date to pay mess fee for the August-December semester. Late payments incur a penalty of Rs 200.', category: 'Academic', date: new Date('2025-07-31'), color: '#ef4444', isImportant: true },
  { title: 'Freshers Night', description: 'Welcome night for new batch 2025. All seniors invited. Cultural performances, DJ, and dinner at UPES ground.', category: 'Social', date: new Date('2025-08-10'), color: '#a855f7', isImportant: true },
  { title: 'Mid-Semester Examinations', description: 'Mid-semester exams for all programs begin. Check your timetable on the UPES portal.', category: 'Academic', date: new Date('2025-09-22'), color: '#ef4444', isImportant: true },
  { title: 'UPES Startup Weekend', description: '48-hour startup event. Form teams, build a product, pitch to investors. Prizes worth Rs 2 lakh.', category: 'Entrepreneurship', date: new Date('2025-08-22'), color: '#f97316', isImportant: false },
  { title: 'TCS CodeVita — Campus Round', description: 'TCS CodeVita competitive programming campus qualifier. Top performers advance to national round.', category: 'Placement', date: new Date('2025-07-28'), color: '#22c55e', isImportant: false },
  { title: 'Internship Portal Opens', description: 'UPES internship portal opens for summer internship applications for 3rd year students.', category: 'Academic', date: new Date('2025-07-15'), color: '#3b82f6', isImportant: true },
  { title: 'Virasat Heritage Festival', description: 'Cultural heritage festival celebrating arts, music, and traditions from across India. Organized by the Cultural Committee.', category: 'Festival', date: new Date('2025-10-05'), color: '#c9a84c', isImportant: false }
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');

    // Clear everything
    await User.deleteMany({});
    await Listing.deleteMany({});
    await Review.deleteMany({});
    await Event.deleteMany({});
    await Notification.deleteMany({});
    await Enquiry.deleteMany({});
    console.log('Cleared all collections');

    // Create users with hashed passwords
    const hash = (pw) => bcrypt.hash(pw, 12);
    const adminPw = await hash('admin123');
    const ownerPw = await hash('owner123');
    const studentPw = await hash('student123');

    const admin = await User.create({
      name: 'CAMPFLIX Admin', email: 'admin@campflix.com',
      password: adminPw, role: 'admin', sapId: '', gender: 'other', isActive: true
    });

    const owners = await User.insertMany([
      { name: 'Rajesh Kumar', email: 'rajesh@owner.com', password: ownerPw, role: 'owner', sapId: '', gender: 'male', isActive: true },
      { name: 'Meena Devi', email: 'meena@owner.com', password: ownerPw, role: 'owner', sapId: '', gender: 'female', isActive: true },
      { name: 'Suresh Patel', email: 'suresh@owner.com', password: ownerPw, role: 'owner', sapId: '', gender: 'male', isActive: true },
      { name: 'Lalita Sharma', email: 'lalita@owner.com', password: ownerPw, role: 'owner', sapId: '', gender: 'female', isActive: true },
      { name: 'Vikram Singh', email: 'vikram@owner.com', password: ownerPw, role: 'owner', sapId: '', gender: 'male', isActive: true },
      { name: 'Anita Negi', email: 'anita@owner.com', password: ownerPw, role: 'owner', sapId: '', gender: 'female', isActive: true }
    ]);

    const students = await User.insertMany([
      { name: 'Sambhav Chhibber', email: 'sambhav@upes.ac.in', password: studentPw, role: 'student', sapId: '500125485', gender: 'male', isActive: true },
      { name: 'Arjun Mehra', email: 'arjun@upes.ac.in', password: studentPw, role: 'student', sapId: '500121001', gender: 'male', isActive: true },
      { name: 'Priya Singh', email: 'priya@upes.ac.in', password: studentPw, role: 'student', sapId: '500121002', gender: 'female', isActive: true },
      { name: 'Kabir Anand', email: 'kabir@upes.ac.in', password: studentPw, role: 'student', sapId: '500121003', gender: 'male', isActive: true },
      { name: 'Nisha Sharma', email: 'nisha@upes.ac.in', password: studentPw, role: 'student', sapId: '500121004', gender: 'female', isActive: true },
      { name: 'Rahul Gupta', email: 'rahul@upes.ac.in', password: studentPw, role: 'student', sapId: '500121005', gender: 'male', isActive: true }
    ]);

    console.log(`Created ${1} admin, ${owners.length} owners, ${students.length} students`);

    // Assign owners to listings
    const ownerIds = owners.map(o => o._id);
    const listingsWithOwners = listings.map((l, i) => ({
      ...l,
      owner: ownerIds[i % ownerIds.length]
    }));

    const createdListings = await Listing.insertMany(listingsWithOwners);
    console.log(`Created ${createdListings.length} listings`);

    // Create reviews
    const reviewData = [
      { listingIdx: 1, userIdx: 0, rating: 5, comment: 'Shivalik Heights is absolutely incredible. The mess food is better than what I get at home, and the Shivalik view from the rooftop at sunset is something I will never forget. Best decision I made coming to UPES.' },
      { listingIdx: 0, userIdx: 1, rating: 5, comment: 'Lalita Girls PG gave me the safest, most comfortable first year away from home. The warden aunty genuinely cares about everyone. My parents stopped worrying after the first week.' },
      { listingIdx: 2, userIdx: 2, rating: 4, comment: 'Planet Fitness is worth every rupee of the Rs 700 membership. The protein bar is a bonus — I have tried every flavor. The equipment is always maintained properly.' },
      { listingIdx: 3, userIdx: 3, rating: 5, comment: 'Sharma Ji is a UPES legend. I have been eating maggi here since first year and I genuinely do not know what I will do without it after graduation. The cheese maggi is the best thing in Dehradun.' },
      { listingIdx: 4, userIdx: 4, rating: 4, comment: 'Planet Bidholi cold coffee hits differently at midnight. The pasta is legendary for good reason. The live music on Saturdays makes it feel like a proper cafe experience, not just a student hangout.' },
      { listingIdx: 5, userIdx: 5, rating: 5, comment: 'SpinClean has saved my life during busy exam periods. I just WhatsApp them, they pick up from my hostel, and clothes come back clean and folded in 24 hours. Rs 500 monthly plan is a steal.' },
      { listingIdx: 6, userIdx: 0, rating: 4, comment: 'Hive Student Living has the best social atmosphere near UPES. I made my closest friends through the weekly community events. The coffee bar at 6 AM before early classes is genuinely lifesaving.' },
      { listingIdx: 7, userIdx: 1, rating: 5, comment: 'Agrasen Mansion PG has been perfect for my first two years. The in-house gym saves me the commute to Planet Fitness, and the 4-meal mess means I never need to cook or order out.' },
      { listingIdx: 8, userIdx: 2, rating: 5, comment: "Ranjeeta aunty's food is the reason I look forward to every meal. The lunch thali has more variety than the UPES canteen and tastes ten times better. I have recommended this PG to every girl asking for my advice." },
      { listingIdx: 9, userIdx: 3, rating: 4, comment: 'FitZone 24 is invaluable during exam season. I train at 1 AM when the stress peaks, and the steam room helps me decompress. Worth paying the extra Rs 200 over other gyms for the 24-hour access.' },
      { listingIdx: 10, userIdx: 4, rating: 5, comment: 'Ananya Parantha Point at 6:30 AM before 8 AM lectures — that sweet lassi is the only reason some of us get out of bed for the early morning slot. Absolutely legendary.' }
    ];

    for (const r of reviewData) {
      if (r.listingIdx < createdListings.length && r.userIdx < students.length) {
        await Review.create({
          listing: createdListings[r.listingIdx]._id,
          user: students[r.userIdx]._id,
          rating: r.rating,
          comment: r.comment,
          isVerified: true,
          sapId: students[r.userIdx].sapId
        });
      }
    }
    console.log(`Created ${reviewData.length} reviews`);

    // Create events
    await Event.insertMany(events);
    console.log(`Created ${events.length} events`);

    console.log('\n=== SEED COMPLETE ===');
    console.log('Login credentials:');
    console.log('  Student: sambhav@upes.ac.in / student123');
    console.log('  Owner:   rajesh@owner.com / owner123');
    console.log('  Admin:   admin@campflix.com / admin123');
    console.log(`\nTotal listings seeded: ${createdListings.length}`);
    console.log('=====================================\n');

    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
}

seed();
