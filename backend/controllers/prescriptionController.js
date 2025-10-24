const Prescription = require('../models/Prescription');
const asyncHandler = require('express-async-handler');
const { mockPrescriptions } = require('../services/mockDataService');

// @desc    Get all prescriptions
// @route   GET /api/prescriptions
// @access  Public
const getPrescriptions = asyncHandler(async (req, res) => {
  try {
    const prescriptions = await Prescription.find().populate('customer').populate('medicines.medicine');
    
    res.status(200).json({
      success: true,
      count: prescriptions.length,
      data: prescriptions
    });
  } catch (error) {
    // If database is not available, return mock data
    res.status(200).json({
      success: true,
      count: mockPrescriptions.length,
      data: mockPrescriptions
    });
  }
});

// @desc    Get single prescription
// @route   GET /api/prescriptions/:id
// @access  Public
const getPrescription = asyncHandler(async (req, res) => {
  try {
    const prescription = await Prescription.findById(req.params.id).populate('customer').populate('medicines.medicine');
    
    if (!prescription) {
      res.status(404);
      throw new Error('Prescription not found');
    }
    
    res.status(200).json({
      success: true,
      data: prescription
    });
  } catch (error) {
    // If database is not available, return mock data
    const prescription = mockPrescriptions.find(p => p._id === req.params.id);
    
    if (!prescription) {
      res.status(404);
      throw new Error('Prescription not found');
    }
    
    res.status(200).json({
      success: true,
      data: prescription
    });
  }
});

// @desc    Create new prescription
// @route   POST /api/prescriptions
// @access  Private
const createPrescription = asyncHandler(async (req, res) => {
  try {
    const prescription = await Prescription.create(req.body);
    
    res.status(201).json({
      success: true,
      data: prescription
    });
  } catch (error) {
    // If database is not available, return mock response
    const newPrescription = {
      _id: String(mockPrescriptions.length + 1),
      ...req.body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    // Add to mock data for consistency
    mockPrescriptions.push(newPrescription);
    
    res.status(201).json({
      success: true,
      data: newPrescription
    });
  }
});

// @desc    Update prescription
// @route   PUT /api/prescriptions/:id
// @access  Private
const updatePrescription = asyncHandler(async (req, res) => {
  try {
    const prescription = await Prescription.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    
    if (!prescription) {
      res.status(404);
      throw new Error('Prescription not found');
    }
    
    res.status(200).json({
      success: true,
      data: prescription
    });
  } catch (error) {
    // If database is not available, return mock response
    const prescriptionIndex = mockPrescriptions.findIndex(p => p._id === req.params.id);
    
    if (prescriptionIndex === -1) {
      res.status(404);
      throw new Error('Prescription not found');
    }
    
    mockPrescriptions[prescriptionIndex] = {
      ...mockPrescriptions[prescriptionIndex],
      ...req.body,
      updatedAt: new Date().toISOString()
    };
    
    res.status(200).json({
      success: true,
      data: mockPrescriptions[prescriptionIndex]
    });
  }
});

// @desc    Delete prescription
// @route   DELETE /api/prescriptions/:id
// @access  Private
const deletePrescription = asyncHandler(async (req, res) => {
  try {
    const prescription = await Prescription.findById(req.params.id);
    
    if (!prescription) {
      res.status(404);
      throw new Error('Prescription not found');
    }
    
    await prescription.remove();
    
    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    // If database is not available, return mock response
    const prescriptionIndex = mockPrescriptions.findIndex(p => p._id === req.params.id);
    
    if (prescriptionIndex === -1) {
      res.status(404);
      throw new Error('Prescription not found');
    }
    
    mockPrescriptions.splice(prescriptionIndex, 1);
    
    res.status(200).json({
      success: true,
      data: {}
    });
  }
});

module.exports = {
  getPrescriptions,
  getPrescription,
  createPrescription,
  updatePrescription,
  deletePrescription
};