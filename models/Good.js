const mongoose = require('mongoose');

const goodSchema = new mongoose.Schema({
  title: {
    type: String,
    trim: true,
    required: [true, 'Title is required'],
    minlength: [3, 'Title must be at least 3 characters'],
    maxlength: [150, 'Title must not be longer than 150 characters'],
  },
  url: {
    type: String,
    trim: true,
    required: [true, 'Url is required'],
    unique: true,
  },
  category: {
    type: String,
    enum: {
      values: ['phones', 'laptops'],
      message: `{VALUE} is not a valid category`,
    },
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: [0.01, 'Price must be greater than 0'],
  },
  image: {
    type: String,
  },
  description: {
    type: String,
  },
  stock: {
    type: Number,
    default: 0,
  },
  show: {
    type: Boolean,
    default: true
  },
}, { timestamps: true });

module.exports = mongoose.model('Good', goodSchema, 'goods');
