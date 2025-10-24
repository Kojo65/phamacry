# Pharmacy Management System

A full-stack web application for managing pharmacy operations including medicines, suppliers, customers, and prescriptions.

## Features

- Medicine inventory management
- Supplier management
- Customer management
- Prescription creation and tracking
- Responsive web interface
- Works with or without MongoDB (mock mode available)

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose (optional)
- RESTful API

### Frontend
- React.js
- Vite
- React Router
- Axios

## Project Structure

```
pharmacy-management-system/
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── config/
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── vite.config.js
└── package.json
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance) - Optional
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd pharmacy-management-system
   ```

2. Install backend dependencies:
   ```bash
   npm install
   ```

3. Install frontend dependencies:
   ```bash
   cd frontend
   npm install
   cd ..
   ```

4. Create a `.env` file in the `backend/config` directory with your configuration:
   ```
   NODE_ENV=development
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/pharmacydb
   JWT_SECRET=your_jwt_secret_here
   ```

### Running the Application

#### Option 1: Using the startup script (Windows)
Double-click on `start-app.bat` or run:
```bash
start-app.bat
```

#### Option 2: Manual startup

1. Start the backend server:
   ```bash
   npm run server
   ```

2. Start the frontend development server:
   ```bash
   npm run client
   ```

3. Or start both concurrently:
   ```bash
   npm run dev
   ```

#### Mock Mode
If MongoDB is not installed or not running, the application will automatically switch to mock mode with sample data.

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## API Endpoints

### Medicines
- `GET /api/medicines` - Get all medicines
- `GET /api/medicines/:id` - Get a specific medicine
- `POST /api/medicines` - Create a new medicine
- `PUT /api/medicines/:id` - Update a medicine
- `DELETE /api/medicines/:id` - Delete a medicine

### Suppliers
- `GET /api/suppliers` - Get all suppliers
- `GET /api/suppliers/:id` - Get a specific supplier
- `POST /api/suppliers` - Create a new supplier
- `PUT /api/suppliers/:id` - Update a supplier
- `DELETE /api/suppliers/:id` - Delete a supplier

### Customers
- `GET /api/customers` - Get all customers
- `GET /api/customers/:id` - Get a specific customer
- `POST /api/customers` - Create a new customer
- `PUT /api/customers/:id` - Update a customer
- `DELETE /api/customers/:id` - Delete a customer

### Prescriptions
- `GET /api/prescriptions` - Get all prescriptions
- `GET /api/prescriptions/:id` - Get a specific prescription
- `POST /api/prescriptions` - Create a new prescription
- `PUT /api/prescriptions/:id` - Update a prescription
- `DELETE /api/prescriptions/:id` - Delete a prescription

## Development

### Backend
The backend is built with Node.js and Express, using MongoDB as the database. The server runs on port 5000 by default.
If MongoDB is not available, the application will automatically fall back to mock mode with sample data.

### Frontend
The frontend is built with React and Vite, providing a fast development experience. It uses React Router for navigation and Axios for API requests.

## Testing

Run the test suite:
```bash
npm test
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License.