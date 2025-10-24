const Customer = require('../models/Customer');
const asyncHandler = require('express-async-handler');
const { mockCustomers } = require('../services/mockDataService');

// @desc    Get all customers
// @route   GET /api/customers
// @access  Public
const getCustomers = asyncHandler(async (req, res) => {
  try {
    const customers = await Customer.find();
    
    res.status(200).json({
      success: true,
      count: customers.length,
      data: customers
    });
  } catch (error) {
    // If database is not available, return mock data
    res.status(200).json({
      success: true,
      count: mockCustomers.length,
      data: mockCustomers
    });
  }
});

// @desc    Get single customer
// @route   GET /api/customers/:id
// @access  Public
const getCustomer = asyncHandler(async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    
    if (!customer) {
      res.status(404);
      throw new Error('Customer not found');
    }
    
    res.status(200).json({
      success: true,
      data: customer
    });
  } catch (error) {
    // If database is not available, return mock data
    const customer = mockCustomers.find(c => c._id === req.params.id);
    
    if (!customer) {
      res.status(404);
      throw new Error('Customer not found');
    }
    
    res.status(200).json({
      success: true,
      data: customer
    });
  }
});

// @desc    Create new customer
// @route   POST /api/customers
// @access  Private
const createCustomer = asyncHandler(async (req, res) => {
  try {
    const customer = await Customer.create(req.body);
    
    res.status(201).json({
      success: true,
      data: customer
    });
  } catch (error) {
    // If database is not available, return mock response
    const newCustomer = {
      _id: String(mockCustomers.length + 1),
      ...req.body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    // Add to mock data for consistency
    mockCustomers.push(newCustomer);
    
    res.status(201).json({
      success: true,
      data: newCustomer
    });
  }
});

// @desc    Update customer
// @route   PUT /api/customers/:id
// @access  Private
const updateCustomer = asyncHandler(async (req, res) => {
  try {
    const customer = await Customer.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    
    if (!customer) {
      res.status(404);
      throw new Error('Customer not found');
    }
    
    res.status(200).json({
      success: true,
      data: customer
    });
  } catch (error) {
    // If database is not available, return mock response
    const customerIndex = mockCustomers.findIndex(c => c._id === req.params.id);
    
    if (customerIndex === -1) {
      res.status(404);
      throw new Error('Customer not found');
    }
    
    mockCustomers[customerIndex] = {
      ...mockCustomers[customerIndex],
      ...req.body,
      updatedAt: new Date().toISOString()
    };
    
    res.status(200).json({
      success: true,
      data: mockCustomers[customerIndex]
    });
  }
});

// @desc    Delete customer
// @route   DELETE /api/customers/:id
// @access  Private
const deleteCustomer = asyncHandler(async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    
    if (!customer) {
      res.status(404);
      throw new Error('Customer not found');
    }
    
    await customer.remove();
    
    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    // If database is not available, return mock response
    const customerIndex = mockCustomers.findIndex(c => c._id === req.params.id);
    
    if (customerIndex === -1) {
      res.status(404);
      throw new Error('Customer not found');
    }
    
    mockCustomers.splice(customerIndex, 1);
    
    res.status(200).json({
      success: true,
      data: {}
    });
  }
});

module.exports = {
  getCustomers,
  getCustomer,
  createCustomer,
  updateCustomer,
  deleteCustomer
};