import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './PrescriptionList.css';

const PrescriptionList = () => {
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPrescriptions();
  }, []);

  const fetchPrescriptions = async () => {
    try {
      const response = await axios.get('/api/prescriptions');
      setPrescriptions(response.data.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch prescriptions');
      setLoading(false);
    }
  };

  const deletePrescription = async (id) => {
    if (window.confirm('Are you sure you want to delete this prescription?')) {
      try {
        await axios.delete(`/api/prescriptions/${id}`);
        fetchPrescriptions(); // Refresh the list
      } catch (err) {
        alert('Failed to delete prescription');
      }
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div className="prescription-list">
      <div className="page-header">
        <h2 className="page-title">Prescriptions</h2>
        <Link to="/prescriptions/new" className="btn btn-primary">
          Create New Prescription
        </Link>
      </div>

      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Doctor</th>
              <th>Date</th>
              <th>Medicines</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {prescriptions.map((prescription) => (
              <tr key={prescription._id}>
                <td>
                  {prescription.customer?.firstName} {prescription.customer?.lastName}
                </td>
                <td>{prescription.doctorName}</td>
                <td>{new Date(prescription.prescriptionDate).toLocaleDateString()}</td>
                <td>
                  <ul className="medicines-list">
                    {prescription.medicines.map((med, index) => (
                      <li key={index}>
                        {med.medicine?.name} - {med.dosage} - Qty: {med.quantity}
                      </li>
                    ))}
                  </ul>
                </td>
                <td>
                  <Link 
                    to={`/prescriptions/edit/${prescription._id}`} 
                    className="btn btn-secondary btn-sm"
                  >
                    Edit
                  </Link>
                  <button 
                    onClick={() => deletePrescription(prescription._id)}
                    className="btn btn-danger btn-sm"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PrescriptionList;