# Pharmacy Management System Architecture

```mermaid
graph TB
    A[Frontend - React/Vite] --> B[Backend API - Node.js/Express]
    B --> C[MongoDB Database]
    
    subgraph Frontend
        A
    end
    
    subgraph Backend
        B
    end
    
    subgraph Data
        C
    end
    
    A -- HTTP/REST --> B
    B -- Mongoose --> C
    
    style A fill:#4CAF50,stroke:#388E3C
    style B fill:#2196F3,stroke:#0D47A1
    style C fill:#FF9800,stroke:#E65100
```

## System Components

### Frontend (React/Vite)
- User interface for pharmacy management
- Built with modern React and Vite for fast development
- Responsive design for various devices
- Components:
  - Dashboard
  - Medicine management
  - Supplier management
  - Customer management
  - Prescription management

### Backend (Node.js/Express)
- RESTful API for all pharmacy operations
- Built with Node.js and Express
- Middleware for authentication, validation, and error handling
- Controllers for business logic
- Models for data structure definitions
- Routes for API endpoints

### Database (MongoDB)
- NoSQL database for storing pharmacy data
- Collections:
  - Medicines
  - Suppliers
  - Customers
  - Prescriptions

## Data Flow

1. User interacts with React frontend
2. Frontend makes HTTP requests to Express backend
3. Backend processes requests and interacts with MongoDB
4. Data is returned to frontend for display
5. Frontend updates UI based on response

## API Endpoints

### Medicines
- GET /api/medicines - Retrieve all medicines
- GET /api/medicines/:id - Retrieve specific medicine
- POST /api/medicines - Create new medicine
- PUT /api/medicines/:id - Update existing medicine
- DELETE /api/medicines/:id - Delete medicine

### Suppliers
- GET /api/suppliers - Retrieve all suppliers
- GET /api/suppliers/:id - Retrieve specific supplier
- POST /api/suppliers - Create new supplier
- PUT /api/suppliers/:id - Update existing supplier
- DELETE /api/suppliers/:id - Delete supplier

### Customers
- GET /api/customers - Retrieve all customers
- GET /api/customers/:id - Retrieve specific customer
- POST /api/customers - Create new customer
- PUT /api/customers/:id - Update existing customer
- DELETE /api/customers/:id - Delete customer

### Prescriptions
- GET /api/prescriptions - Retrieve all prescriptions
- GET /api/prescriptions/:id - Retrieve specific prescription
- POST /api/prescriptions - Create new prescription
- PUT /api/prescriptions/:id - Update existing prescription
- DELETE /api/prescriptions/:id - Delete prescription