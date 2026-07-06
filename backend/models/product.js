const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  shortName: { type: String },
  category: { type: String, required: true, enum: ['headphones', 'speakers', 'earphones'] },
  price: { type: Number, required: true },
  description: { type: String },
  features: { type: String },
  new: { type: Boolean, default: false },
  image: { type: String },
  includes: [
    {
      quantity: Number,
      item: String
    }
  ],
  gallery: {
    first: String,
    second: String,
    third: String
  },
  others: [
    {
      slug: String,
      name: String,
      image: String
    }
  ]
});

module.exports = mongoose.model('Product', productSchema);