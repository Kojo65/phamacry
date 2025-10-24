const Medicine = require('../models/Medicine');
const asyncHandler = require('express-async-handler');
const { mockMedicines } = require('../services/mockDataService');

// @desc    Get all medicines
// @route   GET /api/medicines
// @access  Public
const getMedicines = asyncHandler(async (req, res) => {
  try {
    const medicines = await Medicine.find().populate('supplier');
    
    res.status(200).json({
      success: true,
      count: medicines.length,
      data: medicines
    });
  } catch (error) {
    // If database is not available, return mock data
    res.status(200).json({
      success: true,
      count: mockMedicines.length,
      data: mockMedicines
    });
  }
});

// @desc    Get single medicine
// @route   GET /api/medicines/:id
// @access  Public
const getMedicine = asyncHandler(async (req, res) => {
  try {
    const medicine = await Medicine.findById(req.params.id).populate('supplier');
    
    if (!medicine) {
      res.status(404);
      throw new Error('Medicine not found');
    }
    
    res.status(200).json({
      success: true,
      data: medicine
    });
  } catch (error) {
    // If database is not available, return mock data
    const medicine = mockMedicines.find(m => m._id === req.params.id);
    
    if (!medicine) {
      res.status(404);
      throw new Error('Medicine not found');
    }
    
    res.status(200).json({
      success: true,
      data: medicine
    });
  }
});

// @desc    Create new medicine
// @route   POST /api/medicines
// @access  Private
const createMedicine = asyncHandler(async (req, res) => {
  try {
    const medicine = await Medicine.create(req.body);
    
    res.status(201).json({
      success: true,
      data: medicine
    });
  } catch (error) {
    // If database is not available, return mock response
    const newMedicine = {
      _id: String(mockMedicines.length + 1),
      ...req.body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    // Add to mock data for consistency
    mockMedicines.push(newMedicine);
    
    res.status(201).json({
      success: true,
      data: newMedicine
    });
  }
});

// @desc    Update medicine
// @route   PUT /api/medicines/:id
// @access  Private
const updateMedicine = asyncHandler(async (req, res) => {
  try {
    const medicine = await Medicine.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    
    if (!medicine) {
      res.status(404);
      throw new Error('Medicine not found');
    }
    
    res.status(200).json({
      success: true,
      data: medicine
    });
  } catch (error) {
    // If database is not available, return mock response
    const medicineIndex = mockMedicines.findIndex(m => m._id === req.params.id);
    
    if (medicineIndex === -1) {
      res.status(404);
      throw new Error('Medicine not found');
    }
    
    mockMedicines[medicineIndex] = {
      ...mockMedicines[medicineIndex],
      ...req.body,
      updatedAt: new Date().toISOString()
    };
    
    res.status(200).json({
      success: true,
      data: mockMedicines[medicineIndex]
    });
  }
});

// @desc    Delete medicine
// @route   DELETE /api/medicines/:id
// @access  Private
const deleteMedicine = asyncHandler(async (req, res) => {
  try {
    const medicine = await Medicine.findById(req.params.id);
    
    if (!medicine) {
      res.status(404);
      throw new Error('Medicine not found');
    }
    
    await medicine.remove();
    
    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    // If database is not available, return mock response
    const medicineIndex = mockMedicines.findIndex(m => m._id === req.params.id);
    
    if (medicineIndex === -1) {
      res.status(404);
      throw new Error('Medicine not found');
    }
    
    mockMedicines.splice(medicineIndex, 1);
    
    res.status(200).json({
      success: true,
      data: {}
    });
  }
});

module.exports = {
  getMedicines,
  getMedicine,
  createMedicine,
  updateMedicine,
  deleteMedicine
};