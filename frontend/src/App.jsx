import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Dashboard from './pages/Dashboard';
import MedicineList from './pages/MedicineList';
import MedicineDetail from './pages/MedicineDetail';
import MedicineForm from './pages/MedicineForm';
import SupplierList from './pages/SupplierList';
import SupplierForm from './pages/SupplierForm';
import CustomerList from './pages/CustomerList';
import CustomerForm from './pages/CustomerForm';
import PrescriptionList from './pages/PrescriptionList';
import PrescriptionForm from './pages/PrescriptionForm';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/medicines" element={<MedicineList />} />
            <Route path="/medicines/new" element={<MedicineForm />} />
            <Route path="/medicines/edit/:id" element={<MedicineForm />} />
            <Route path="/medicines/:id" element={<MedicineDetail />} />
            <Route path="/suppliers" element={<SupplierList />} />
            <Route path="/suppliers/new" element={<SupplierForm />} />
            <Route path="/suppliers/edit/:id" element={<SupplierForm />} />
            <Route path="/customers" element={<CustomerList />} />
            <Route path="/customers/new" element={<CustomerForm />} />
            <Route path="/customers/edit/:id" element={<CustomerForm />} />
            <Route path="/prescriptions" element={<PrescriptionList />} />
            <Route path="/prescriptions/new" element={<PrescriptionForm />} />
            <Route path="/prescriptions/edit/:id" element={<PrescriptionForm />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;