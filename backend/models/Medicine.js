const mongoose = require('mongoose');

const MedicineSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a medicine name'],
    unique: true,
    trim: true,
    maxlength: [100, 'Name cannot be more than 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Please add a description']
  },
  price: {
    type: Number,
    required: [true, 'Please add a price']
  },
  quantity: {
    type: Number,
    required: [true, 'Please add quantity']
  },
  expiryDate: {
    type: Date,
    required: [true, 'Please add an expiry date']
  },
  supplier: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Supplier',
    required: true
  },
  category: {
    type: String,
    required: [true, 'Please add a category'],
    enum: ['prescription', 'otc', 'supplements']
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Medicine', MedicineSchema);