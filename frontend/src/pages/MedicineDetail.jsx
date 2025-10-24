import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import './MedicineDetail.css';

const MedicineDetail = () => {
  const [medicine, setMedicine] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    fetchMedicine();
  }, [id]);

  const fetchMedicine = async () => {
    try {
      const response = await axios.get(`/api/medicines/${id}`);
      setMedicine(response.data.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch medicine details');
      setLoading(false);
    }
  };

  const deleteMedicine = async () => {
    if (window.confirm('Are you sure you want to delete this medicine? This action cannot be undone.')) {
      try {
        await axios.delete(`/api/medicines/${id}`);
        navigate('/medicines');
      } catch (err) {
        alert('Failed to delete medicine');
      }
    }
  };

  const getCategoryLabel = (category) => {
    switch (category) {
      case 'prescription': return 'Prescription';
      case 'otc': return 'Over the Counter';
      case 'supplements': return 'Supplements';
      default: return category;
    }
  };

  const getDaysUntilExpiry = (expiryDate) => {
    const today = new Date();
    const expiry = new Date(expiryDate);
    const diffTime = expiry - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getExpiryStatus = (expiryDate) => {
    const days = getDaysUntilExpiry(expiryDate);
    if (days < 0) return 'expired';
    if (days < 30) return 'expiring-soon';
    return 'valid';
  };

  if (loading) return <div className="loading-container"><div className="spinner"></div><p>Loading medicine details...</p></div>;
  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!medicine) return <div className="alert alert-danger">Medicine not found</div>;

  return (
    <div className="medicine-detail">
      <div className="page-header">
        <div className="header-content">
          <h2 className="page-title">{medicine.name}</h2>
          <p className="page-subtitle">Medicine details and information</p>
        </div>
        <Link to="/medicines" className="btn btn-secondary">
          ← Back to Medicines
        </Link>
      </div>

      <div className="medicine-content">
        <div className="medicine-info">
          <div className="info-card">
            <h3>Basic Information</h3>
            <div className="info-row">
              <span className="info-label">Name:</span>
              <span className="info-value">{medicine.name}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Category:</span>
              <span className="info-value">
                <span className={`category-badge ${medicine.category}`}>
                  {getCategoryLabel(medicine.category)}
                </span>
              </span>
            </div>
            <div className="info-row">
              <span className="info-label">Description:</span>
              <span className="info-value">{medicine.description}</span>
            </div>
          </div>

          <div className="info-card">
            <h3>Inventory Details</h3>
            <div className="info-row">
              <span className="info-label">Price:</span>
              <span className="info-value">${medicine.price.toFixed(2)}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Quantity:</span>
              <span className="info-value">
                <span className={`quantity-badge ${medicine.quantity < 10 ? 'low' : ''}`}>
                  {medicine.quantity} units
                </span>
              </span>
            </div>
            <div className="info-row">
              <span className="info-label">Expiry Date:</span>
              <span className="info-value">
                <span className={`expiry-badge ${getExpiryStatus(medicine.expiryDate)}`}>
                  {new Date(medicine.expiryDate).toLocaleDateString()}
                  {getExpiryStatus(medicine.expiryDate) !== 'valid' && (
                    <span className="expiry-warning">
                      ({getDaysUntilExpiry(medicine.expiryDate)} days)
                    </span>
                  )}
                </span>
              </span>
            </div>
          </div>

          <div className="info-card">
            <h3>Supplier Information</h3>
            <div className="info-row">
              <span className="info-label">Supplier:</span>
              <span className="info-value">{medicine.supplier?.name || 'N/A'}</span>
            </div>
            {medicine.supplier && (
              <>
                <div className="info-row">
                  <span className="info-label">Email:</span>
                  <span className="info-value">{medicine.supplier.email || 'N/A'}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Phone:</span>
                  <span className="info-value">{medicine.supplier.phone || 'N/A'}</span>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="medicine-actions">
          <h3>Actions</h3>
          <div className="action-buttons">
            <Link to={`/medicines/edit/${medicine._id}`} className="btn btn-primary">
              Edit Medicine
            </Link>
            <button onClick={deleteMedicine} className="btn btn-danger">
              Delete Medicine
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MedicineDetail;