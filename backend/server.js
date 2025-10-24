const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const morgan = require('morgan');


// Load env vars
dotenv.config({ path: __dirname + '/config/config.env' });

// Connect to database
connectDB();

const app = express();

// Body parser middleware
app.use(express.json());
app.use(cors());

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Pharmacy Management System API' });
});

// Medicine routes
app.use('/api/medicines', require('./routes/medicineRoutes'));

// Supplier routes
app.use('/api/suppliers', require('./routes/supplierRoutes'));

// Customer routes
app.use('/api/customers', require('./routes/customerRoutes'));

// Prescription routes
app.use('/api/prescriptions', require('./routes/prescriptionRoutes'));

const PORT = process.env.PORT || 5000;

app.listen(PORT, console.log(`Server running on port ${PORT}`));

// Export app for testing
module.exports = app;