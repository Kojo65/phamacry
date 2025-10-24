import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './MedicineList.css';

const MedicineList = () => {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');

  useEffect(() => {
    fetchMedicines();
  }, []);

  const fetchMedicines = async () => {
    try {
      const response = await axios.get('/api/medicines');
      setMedicines(response.data.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch medicines');
      setLoading(false);
    }
  };

  const deleteMedicine = async (id) => {
    if (window.confirm('Are you sure you want to delete this medicine?')) {
      try {
        await axios.delete(`/api/medicines/${id}`);
        fetchMedicines(); // Refresh the list
      } catch (err) {
        alert('Failed to delete medicine');
      }
    }
  };

  // Filter medicines based on search term and category
  const filteredMedicines = medicines.filter(medicine => {
    const matchesSearch = medicine.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          medicine.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || medicine.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  // Sort medicines
  const sortedMedicines = [...filteredMedicines].sort((a, b) => {
    let aValue = a[sortBy];
    let bValue = b[sortBy];
    
    // Handle special cases
    if (sortBy === 'price' || sortBy === 'quantity') {
      aValue = parseFloat(aValue);
      bValue = parseFloat(bValue);
    } else if (sortBy === 'expiryDate') {
      aValue = new Date(aValue);
      bValue = new Date(bValue);
    }
    
    if (sortOrder === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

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

  if (loading) return <div className="loading-container"><div className="spinner"></div><p>Loading medicines...</p></div>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div className="medicine-list">
      <div className="page-header">
        <div className="header-content">
          <h2 className="page-title">Medicine Inventory</h2>
          <p className="page-subtitle">Manage your pharmacy medicine stock</p>
        </div>
        <Link to="/medicines/new" className="btn btn-primary">
          <span className="btn-icon">➕</span> Add New Medicine
        </Link>
      </div>

      <div className="filters">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search medicines..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="filter-box">
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Categories</option>
            <option value="prescription">Prescription</option>
            <option value="otc">Over the Counter</option>
            <option value="supplements">Supplements</option>
          </select>
        </div>
        <div className="sort-box">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="sort-select"
          >
            <option value="name">Sort by Name</option>
            <option value="price">Sort by Price</option>
            <option value="quantity">Sort by Quantity</option>
            <option value="expiryDate">Sort by Expiry Date</option>
            <option value="category">Sort by Category</option>
          </select>
          <button 
            className="sort-order-btn"
            onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
          >
            {sortOrder === 'asc' ? '↑' : '↓'}
          </button>
        </div>
      </div>

      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Description</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Expiry Date</th>
              <th>Supplier</th>
              <th>Category</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {sortedMedicines.length > 0 ? (
              sortedMedicines.map((medicine) => (
                <tr key={medicine._id}>
                  <td data-label="Name">
                    <Link to={`/medicines/${medicine._id}`} className="medicine-link">
                      {medicine.name}
                    </Link>
                  </td>
                  <td data-label="Description">{medicine.description}</td>
                  <td data-label="Price">${medicine.price.toFixed(2)}</td>
                  <td data-label="Quantity">
                    <span className={`quantity-badge ${medicine.quantity < 10 ? 'low' : ''}`}>
                      {medicine.quantity}
                    </span>
                  </td>
                  <td data-label="Expiry Date">
                    <span className={`expiry-badge ${getExpiryStatus(medicine.expiryDate)}`}>
                      {new Date(medicine.expiryDate).toLocaleDateString()}
                      {getExpiryStatus(medicine.expiryDate) !== 'valid' && (
                        <span className="expiry-warning">
                          ({getDaysUntilExpiry(medicine.expiryDate)} days)
                        </span>
                      )}
                    </span>
                  </td>
                  <td data-label="Supplier">{medicine.supplier?.name || 'N/A'}</td>
                  <td data-label="Category">
                    <span className={`category-badge ${medicine.category}`}>
                      {getCategoryLabel(medicine.category)}
                    </span>
                  </td>
                  <td data-label="Actions">
                    <div className="action-buttons">
                      <Link 
                        to={`/medicines/${medicine._id}`} 
                        className="btn btn-info btn-sm"
                      >
                        View
                      </Link>
                      <Link 
                        to={`/medicines/edit/${medicine._id}`} 
                        className="btn btn-secondary btn-sm"
                      >
                        Edit
                      </Link>
                      <button 
                        onClick={() => deleteMedicine(medicine._id)}
                        className="btn btn-danger btn-sm"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="no-data">
                  No medicines found matching your criteria
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      
      <div className="summary-stats">
        <div className="stat-card">
          <h3>Total Medicines</h3>
          <p className="stat-number">{sortedMedicines.length}</p>
        </div>
        <div className="stat-card">
          <h3>Low Stock Items</h3>
          <p className="stat-number">{sortedMedicines.filter(m => m.quantity < 10).length}</p>
        </div>
        <div className="stat-card">
          <h3>Expiring Soon</h3>
          <p className="stat-number">{sortedMedicines.filter(m => getDaysUntilExpiry(m.expiryDate) < 30 && getDaysUntilExpiry(m.expiryDate) >= 0).length}</p>
        </div>
      </div>
    </div>
  );
};

export default MedicineList;