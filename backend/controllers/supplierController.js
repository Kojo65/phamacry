const Supplier = require('../models/Supplier');
const asyncHandler = require('express-async-handler');
const { mockSuppliers } = require('../services/mockDataService');

// @desc    Get all suppliers
// @route   GET /api/suppliers
// @access  Public
const getSuppliers = asyncHandler(async (req, res) => {
  try {
    const suppliers = await Supplier.find();
    
    res.status(200).json({
      success: true,
      count: suppliers.length,
      data: suppliers
    });
  } catch (error) {
    // If database is not available, return mock data
    res.status(200).json({
      success: true,
      count: mockSuppliers.length,
      data: mockSuppliers
    });
  }
});

// @desc    Get single supplier
// @route   GET /api/suppliers/:id
// @access  Public
const getSupplier = asyncHandler(async (req, res) => {
  try {
    const supplier = await Supplier.findById(req.params.id);
    
    if (!supplier) {
      res.status(404);
      throw new Error('Supplier not found');
    }
    
    res.status(200).json({
      success: true,
      data: supplier
    });
  } catch (error) {
    // If database is not available, return mock data
    const supplier = mockSuppliers.find(s => s._id === req.params.id);
    
    if (!supplier) {
      res.status(404);
      throw new Error('Supplier not found');
    }
    
    res.status(200).json({
      success: true,
      data: supplier
    });
  }
});

// @desc    Create new supplier
// @route   POST /api/suppliers
// @access  Private
const createSupplier = asyncHandler(async (req, res) => {
  try {
    const supplier = await Supplier.create(req.body);
    
    res.status(201).json({
      success: true,
      data: supplier
    });
  } catch (error) {
    // If database is not available, return mock response
    const newSupplier = {
      _id: String(mockSuppliers.length + 1),
      ...req.body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    // Add to mock data for consistency
    mockSuppliers.push(newSupplier);
    
    res.status(201).json({
      success: true,
      data: newSupplier
    });
  }
});

// @desc    Update supplier
// @route   PUT /api/suppliers/:id
// @access  Private
const updateSupplier = asyncHandler(async (req, res) => {
  try {
    const supplier = await Supplier.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    
    if (!supplier) {
      res.status(404);
      throw new Error('Supplier not found');
    }
    
    res.status(200).json({
      success: true,
      data: supplier
    });
  } catch (error) {
    // If database is not available, return mock response
    const supplierIndex = mockSuppliers.findIndex(s => s._id === req.params.id);
    
    if (supplierIndex === -1) {
      res.status(404);
      throw new Error('Supplier not found');
    }
    
    mockSuppliers[supplierIndex] = {
      ...mockSuppliers[supplierIndex],
      ...req.body,
      updatedAt: new Date().toISOString()
    };
    
    res.status(200).json({
      success: true,
      data: mockSuppliers[supplierIndex]
    });
  }
});

// @desc    Delete supplier
// @route   DELETE /api/suppliers/:id
// @access  Private
const deleteSupplier = asyncHandler(async (req, res) => {
  try {
    const supplier = await Supplier.findById(req.params.id);
    
    if (!supplier) {
      res.status(404);
      throw new Error('Supplier not found');
    }
    
    await supplier.remove();
    
    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    // If database is not available, return mock response
    const supplierIndex = mockSuppliers.findIndex(s => s._id === req.params.id);
    
    if (supplierIndex === -1) {
      res.status(404);
      throw new Error('Supplier not found');
    }
    
    mockSuppliers.splice(supplierIndex, 1);
    
    res.status(200).json({
      success: true,
      data: {}
    });
  }
});

module.exports = {
  getSuppliers,
  getSupplier,
  createSupplier,
  updateSupplier,
  deleteSupplier
};