const mongoose = require('mongoose');

const PrescriptionSchema = new mongoose.Schema({
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Customer',
    required: true
  },
  doctorName: {
    type: String,
    required: [true, 'Please add doctor name'],
    trim: true,
    maxlength: [50, 'Doctor name cannot be more than 50 characters']
  },
  prescriptionDate: {
    type: Date,
    default: Date.now
  },
  medicines: [{
    medicine: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Medicine',
      required: true
    },
    dosage: {
      type: String,
      required: true
    },
    duration: {
      type: String,
      required: true
    },
    quantity: {
      type: Number,
      required: true
    }
  }],
  notes: {
    type: String
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Prescription', PrescriptionSchema);