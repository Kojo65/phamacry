# Pharmacy Management System - Usage Guide

## System Overview

This Pharmacy Management System is a full-stack web application that allows pharmacies to manage their inventory, suppliers, customers, and prescriptions through an intuitive web interface.

## Prerequisites

Before running the application, ensure you have the following installed:
- Node.js (version 14 or higher)
- npm (comes with Node.js)
- MongoDB (optional - for persistent data storage)

## Installation

1. **Clone or download the project** to your local machine.

2. **Install backend dependencies:**
   ```bash
   cd pharmacy-management-system
   npm install
   ```

3. **Install frontend dependencies:**
   ```bash
   cd frontend
   npm install
   cd ..
   ```

## Running the Application

### Option 1: Run Both Frontend and Backend Together
```bash
npm run dev
```
This command will start both the backend server and frontend development server concurrently.

### Option 2: Run Backend and Frontend Separately

**Start the backend server:**
```bash
npm run server
```

**In a new terminal, start the frontend development server:**
```bash
npm run client
```

## Accessing the Application

Once both servers are running:

- **Frontend**: Open your browser and navigate to `http://localhost:3001`
- **Backend API**: The API will be available at `http://localhost:5000`

Note: If port 3001 is already in use, Vite will automatically select the next available port and display it in the terminal.

## Features and Functionality

### Dashboard
The main dashboard provides an overview of the pharmacy's key metrics including:
- Total number of medicines in inventory
- Active suppliers count
- Registered customers count
- Prescriptions issued this month

### Medicine Management
- View all medicines in inventory
- Add new medicines with details like name, description, price, quantity, expiry date, and category
- Edit existing medicine information
- Delete medicines from inventory

### Supplier Management
- Maintain a list of suppliers
- Add new suppliers with contact information and address
- Update supplier details
- Remove suppliers

### Customer Management
- Keep track of customer information
- Register new customers with personal details
- Update customer records
- Delete customer entries

### Prescription Management
- Create and manage prescriptions
- Associate prescriptions with customers
- Include multiple medicines in a single prescription
- Specify dosage, duration, and quantity for each medicine
- Add doctor information and notes

## API Endpoints

All API endpoints are prefixed with `/api`:

### Medicines
- `GET /api/medicines` - Retrieve all medicines
- `GET /api/medicines/:id` - Retrieve a specific medicine
- `POST /api/medicines` - Create a new medicine
- `PUT /api/medicines/:id` - Update an existing medicine
- `DELETE /api/medicines/:id` - Delete a medicine

### Suppliers
- `GET /api/suppliers` - Retrieve all suppliers
- `GET /api/suppliers/:id` - Retrieve a specific supplier
- `POST /api/suppliers` - Create a new supplier
- `PUT /api/suppliers/:id` - Update an existing supplier
- `DELETE /api/suppliers/:id` - Delete a supplier

### Customers
- `GET /api/customers` - Retrieve all customers
- `GET /api/customers/:id` - Retrieve a specific customer
- `POST /api/customers` - Create a new customer
- `PUT /api/customers/:id` - Update an existing customer
- `DELETE /api/customers/:id` - Delete a customer

### Prescriptions
- `GET /api/prescriptions` - Retrieve all prescriptions
- `GET /api/prescriptions/:id` - Retrieve a specific prescription
- `POST /api/prescriptions` - Create a new prescription
- `PUT /api/prescriptions/:id` - Update an existing prescription
- `DELETE /api/prescriptions/:id` - Delete a prescription

## Database Configuration

The application is configured to work with MongoDB. If MongoDB is not available, the application will automatically fall back to mock data mode for demonstration purposes.

To configure MongoDB:

1. Install MongoDB on your system or use a cloud MongoDB service
2. Update the `backend/config/config.env` file with your MongoDB connection string:
   ```
   MONGO_URI=your_mongodb_connection_string_here
   ```

## Development

### Backend Structure
The backend is built with Node.js and Express, organized into:
- Controllers: Handle business logic
- Models: Define data schemas
- Routes: Define API endpoints
- Middleware: Handle requests and responses
- Config: Configuration files

### Frontend Structure
The frontend is built with React and Vite, organized into:
- Components: Reusable UI elements
- Pages: Individual page views
- Assets: Images and other static files

### Technologies Used
- **Backend**: Node.js, Express, MongoDB/Mongoose
- **Frontend**: React, Vite, React Router
- **Development Tools**: npm, nodemon, concurrently

## Troubleshooting

### Common Issues

1. **Port already in use**: If you see a message that port 5000 or 3000 is already in use, the application will automatically select the next available port.

2. **MongoDB connection failed**: If MongoDB is not installed or running, the application will automatically switch to mock data mode.

3. **CORS errors**: The application includes CORS middleware to handle cross-origin requests between frontend and backend.

### Testing the API

You can test the API endpoints using:
- Browser: Navigate to `http://localhost:5000/api/medicines` to see medicine data
- curl: `curl http://localhost:5000/api/medicines`
- Postman or similar API testing tools

## Future Enhancements

Potential features for future development:
- User authentication and authorization
- Inventory alerts for low stock items
- Reporting and analytics
- Barcode scanning for medicine identification
- Integration with payment systems
- Mobile-responsive design improvements

## Support

For issues, questions, or contributions, please refer to the project documentation or contact the development team.