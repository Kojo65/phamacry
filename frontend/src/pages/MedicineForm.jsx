import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import './MedicineForm.css';

const MedicineForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    quantity: '',
    expiryDate: '',
    supplier: '',
    category: 'otc'
  });
  
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [success, setSuccess] = useState('');
  const [formErrors, setFormErrors] = useState({});
  
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    fetchSuppliers();
    if (id) {
      setIsEditing(true);
      fetchMedicine(id);
    }
  }, [id]);

  const fetchSuppliers = async () => {
    try {
      const response = await axios.get('/api/suppliers');
      setSuppliers(response.data.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch suppliers');
      setLoading(false);
    }
  };

  const fetchMedicine = async (medicineId) => {
    try {
      const response = await axios.get(`/api/medicines/${medicineId}`);
      const medicine = response.data.data;
      setFormData({
        name: medicine.name,
        description: medicine.description,
        price: medicine.price,
        quantity: medicine.quantity,
        expiryDate: medicine.expiryDate.split('T')[0], // Format date for input
        supplier: medicine.supplier._id,
        category: medicine.category
      });
    } catch (err) {
      setError('Failed to fetch medicine');
    }
  };

  const validateForm = () => {
    const errors = {};
    
    if (!formData.name.trim()) {
      errors.name = 'Medicine name is required';
    }
    
    if (!formData.description.trim()) {
      errors.description = 'Description is required';
    }
    
    if (formData.price === '' || parseFloat(formData.price) <= 0) {
      errors.price = 'Price must be a positive number';
    }
    
    if (formData.quantity === '' || parseInt(formData.quantity) < 0) {
      errors.quantity = 'Quantity must be a non-negative number';
    }
    
    if (!formData.expiryDate) {
      errors.expiryDate = 'Expiry date is required';
    } else {
      const expiryDate = new Date(formData.expiryDate);
      const today = new Date();
      if (expiryDate < today) {
        errors.expiryDate = 'Expiry date must be in the future';
      }
    }
    
    if (!formData.supplier) {
      errors.supplier = 'Supplier is required';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    
    // Clear error for this field when user starts typing
    if (formErrors[name]) {
      setFormErrors({ ...formErrors, [name]: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess('');
    setError('');
    
    if (!validateForm()) {
      setError('Please fix the errors below');
      return;
    }
    
    try {
      if (isEditing) {
        await axios.put(`/api/medicines/${id}`, formData);
        setSuccess('Medicine updated successfully!');
      } else {
        await axios.post('/api/medicines', formData);
        setSuccess('Medicine added successfully!');
      }
      
      // Redirect to medicines list after 1.5 seconds
      setTimeout(() => {
        navigate('/medicines');
      }, 1500);
    } catch (err) {
      setError('Failed to save medicine: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleCancel = () => {
    if (window.confirm('Are you sure you want to cancel? Any unsaved changes will be lost.')) {
      navigate('/medicines');
    }
  };

  if (loading) return <div className="loading-container"><div className="spinner"></div><p>Loading form data...</p></div>;
  
  return (
    <div className="medicine-form">
      <div className="form-header">
        <div className="header-content">
          <h2 className="page-title">{isEditing ? 'Edit Medicine' : 'Add New Medicine'}</h2>
          <p className="page-subtitle">{isEditing ? 'Update medicine details' : 'Add a new medicine to your inventory'}</p>
        </div>
        <Link to="/medicines" className="btn btn-secondary" onClick={(e) => {
          e.preventDefault();
          handleCancel();
        }}>
          ← Back to Medicines
        </Link>
      </div>
      
      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}
      
      <form onSubmit={handleSubmit} className="form-container">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="name">Medicine Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Enter medicine name"
              className={formErrors.name ? 'error' : ''}
            />
            {formErrors.name && <span className="error-message">{formErrors.name}</span>}
          </div>
          
          <div className="form-group">
            <label htmlFor="category">Category *</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
              className={formErrors.category ? 'error' : ''}
            >
              <option value="prescription">Prescription</option>
              <option value="otc">Over the Counter</option>
              <option value="supplements">Supplements</option>
            </select>
            {formErrors.category && <span className="error-message">{formErrors.category}</span>}
          </div>
        </div>
        
        <div className="form-group">
          <label htmlFor="description">Description *</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            placeholder="Enter medicine description"
            rows="4"
            className={formErrors.description ? 'error' : ''}
          ></textarea>
          {formErrors.description && <span className="error-message">{formErrors.description}</span>}
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="price">Price ($) *</label>
            <input
              type="number"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleChange}
              step="0.01"
              min="0"
              required
              placeholder="0.00"
              className={formErrors.price ? 'error' : ''}
            />
            {formErrors.price && <span className="error-message">{formErrors.price}</span>}
          </div>
          
          <div className="form-group">
            <label htmlFor="quantity">Quantity *</label>
            <input
              type="number"
              id="quantity"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              min="0"
              required
              placeholder="Enter quantity"
              className={formErrors.quantity ? 'error' : ''}
            />
            {formErrors.quantity && <span className="error-message">{formErrors.quantity}</span>}
          </div>
          
          <div className="form-group">
            <label htmlFor="expiryDate">Expiry Date *</label>
            <input
              type="date"
              id="expiryDate"
              name="expiryDate"
              value={formData.expiryDate}
              onChange={handleChange}
              required
              className={formErrors.expiryDate ? 'error' : ''}
            />
            {formErrors.expiryDate && <span className="error-message">{formErrors.expiryDate}</span>}
          </div>
        </div>
        
        <div className="form-group">
          <label htmlFor="supplier">Supplier *</label>
          <select
            id="supplier"
            name="supplier"
            value={formData.supplier}
            onChange={handleChange}
            required
            className={formErrors.supplier ? 'error' : ''}
          >
            <option value="">Select a supplier</option>
            {suppliers.map((supplier) => (
              <option key={supplier._id} value={supplier._id}>
                {supplier.name}
              </option>
            ))}
          </select>
          {formErrors.supplier && <span className="error-message">{formErrors.supplier}</span>}
        </div>
        
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {isEditing ? 'Update Medicine' : 'Add Medicine'}
          </button>
          <button type="button" className="btn btn-secondary" onClick={handleCancel}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default MedicineForm;