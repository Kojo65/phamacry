const request = require('supertest');
const express = require('express');
const medicineRoutes = require('../routes/medicineRoutes');
const supplierRoutes = require('../routes/supplierRoutes');
const customerRoutes = require('../routes/customerRoutes');
const prescriptionRoutes = require('../routes/prescriptionRoutes');

// Import mock data to ensure tests work in mock mode
const { mockMedicines, mockSuppliers, mockCustomers, mockPrescriptions } = require('../services/mockDataService');

// Create a test app
const app = express();
app.use(express.json());

// Add routes
app.get('/', (req, res) => {
  res.json({ message: 'Pharmacy Management System API' });
});

app.use('/api/medicines', medicineRoutes);
app.use('/api/suppliers', supplierRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/prescriptions', prescriptionRoutes);

// Test suite
describe('API Endpoints', () => {
  it('should return welcome message for root endpoint', async () => {
    const res = await request(app).get('/');
    expect(res.status).toBe(200);
    expect(res.body.message).toBe('Pharmacy Management System API');
  }, 15000);

  it('should return list of medicines', async () => {
    const res = await request(app).get('/api/medicines');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data).toBeDefined();
  }, 15000);

  it('should return list of suppliers', async () => {
    const res = await request(app).get('/api/suppliers');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data).toBeDefined();
  }, 15000);

  it('should return list of customers', async () => {
    const res = await request(app).get('/api/customers');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data).toBeDefined();
  }, 15000);

  it('should return list of prescriptions', async () => {
    const res = await request(app).get('/api/prescriptions');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data).toBeDefined();
  }, 15000);
});