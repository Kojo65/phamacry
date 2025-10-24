# Pharmacy Management System - Project Structure

## Root Directory

```
pharmacy-management-system/
├── backend/
├── frontend/
├── node_modules/
├── package.json
├── README.md
├── SUMMARY.md
├── architecture.md
└── PROJECT_STRUCTURE.md
```

## Backend Structure

```
backend/
├── config/
│   ├── db.js
│   └── config.env
├── controllers/
│   ├── customerController.js
│   ├── medicineController.js
│   ├── prescriptionController.js
│   └── supplierController.js
├── middleware/
│   └── async.js
├── models/
│   ├── Customer.js
│   ├── Medicine.js
│   ├── Prescription.js
│   └── Supplier.js
├── routes/
│   ├── customerRoutes.js
│   ├── medicineRoutes.js
│   ├── prescriptionRoutes.js
│   └── supplierRoutes.js
├── services/
│   └── mockDataService.js
└── server.js
```

## Frontend Structure

```
frontend/
├── node_modules/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/
│   │   ├── pharmacy-icon.svg
│   │   └── react.svg
│   ├── components/
│   │   ├── Header.css
│   │   └── Header.jsx
│   ├── pages/
│   │   ├── CustomerForm.css
│   │   ├── CustomerForm.jsx
│   │   ├── CustomerList.css
│   │   ├── CustomerList.jsx
│   │   ├── Dashboard.css
│   │   ├── Dashboard.jsx
│   │   ├── MedicineForm.css
│   │   ├── MedicineForm.jsx
│   │   ├── MedicineList.css
│   │   ├── MedicineList.jsx
│   │   ├── PrescriptionForm.css
│   │   ├── PrescriptionForm.jsx
│   │   ├── PrescriptionList.css
│   │   ├── PrescriptionList.jsx
│   │   ├── SupplierForm.css
│   │   ├── SupplierForm.jsx
│   │   ├── SupplierList.css
│   │   └── SupplierList.jsx
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Key Files

### Backend Configuration
- `backend/config/config.env` - Environment variables
- `backend/config/db.js` - Database connection logic
- `backend/server.js` - Main server entry point

### Backend Models
- `backend/models/Medicine.js` - Medicine schema and model
- `backend/models/Supplier.js` - Supplier schema and model
- `backend/models/Customer.js` - Customer schema and model
- `backend/models/Prescription.js` - Prescription schema and model

### Backend Controllers
- `backend/controllers/medicineController.js` - Medicine CRUD operations
- `backend/controllers/supplierController.js` - Supplier CRUD operations
- `backend/controllers/customerController.js` - Customer CRUD operations
- `backend/controllers/prescriptionController.js` - Prescription CRUD operations

### Backend Routes
- `backend/routes/medicineRoutes.js` - Medicine API routes
- `backend/routes/supplierRoutes.js` - Supplier API routes
- `backend/routes/customerRoutes.js` - Customer API routes
- `backend/routes/prescriptionRoutes.js` - Prescription API routes

### Frontend Components
- `frontend/src/components/Header.jsx` - Navigation header
- `frontend/src/pages/Dashboard.jsx` - Main dashboard view
- `frontend/src/pages/MedicineList.jsx` - Medicine listing page
- `frontend/src/pages/MedicineForm.jsx` - Medicine creation/editing form
- `frontend/src/pages/SupplierList.jsx` - Supplier listing page
- `frontend/src/pages/SupplierForm.jsx` - Supplier creation/editing form
- `frontend/src/pages/CustomerList.jsx` - Customer listing page
- `frontend/src/pages/CustomerForm.jsx` - Customer creation/editing form
- `frontend/src/pages/PrescriptionList.jsx` - Prescription listing page
- `frontend/src/pages/PrescriptionForm.jsx` - Prescription creation/editing form

### Configuration Files
- `package.json` - Root package configuration with scripts
- `frontend/package.json` - Frontend package configuration
- `frontend/vite.config.js` - Vite configuration with proxy setup