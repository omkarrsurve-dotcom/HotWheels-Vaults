const mongoose = require('mongoose');

const carSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: [true, 'Car name is required'],
    trim: true
  },
  series: {
    type: String,
    required: [true, 'Series is required'],
    trim: true
  },
  year: {
    type: Number,
    required: [true, 'Year is required'],
    min: 1968,
    max: new Date().getFullYear() + 1
  },
  color: {
    type: String,
    required: [true, 'Color is required']
  },
  category: {
    type: String,
    enum: ['Muscle Cars', 'Sports Cars', 'Trucks', 'Race Cars', 'Fantasy', 'Classic', 'Movie/TV Cars', 'Other'],
    default: 'Other'
  },
  condition: {
    type: String,
    enum: ['Mint', 'Near Mint', 'Good', 'Fair', 'Poor'],
    default: 'Mint'
  },
  price: {
    type: Number,
    default: 0
  },
  isForSale: {
    type: Boolean,
    default: false
  },
  isFavorite: {
    type: Boolean,
    default: false
  },
  image: {
    type: String,
    default: ''
  },
  description: {
    type: String,
    default: ''
  },
  manufacturer: {
    type: String,
    default: 'Hot Wheels'
  },
  tampo: {
    type: String,
    default: ''
  },
  castingNumber: {
    type: String,
    default: ''
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Car', carSchema);
