import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import './PrescriptionForm.css';

const PrescriptionForm = () => {
  const [formData, setFormData] = useState({
    customer: '',
    doctorName: '',
    prescriptionDate: new Date().toISOString().split('T')[0],
    medicines: [
      {
        medicine: '',
        dosage: '',
        duration: '',
        quantity: ''
      }
    ],
    notes: ''
  });
  
  const [customers, setCustomers] = useState([]);
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    Promise.all([
      fetchCustomers(),
      fetchMedicines()
    ]).then(() => {
      if (id) {
        setIsEditing(true);
        fetchPrescription(id);
      } else {
        setLoading(false);
      }
    });
  }, [id]);

  const fetchCustomers = async () => {
    try {
      const response = await axios.get('/api/customers');
      setCustomers(response.data.data);
    } catch (err) {
      setError('Failed to fetch customers');
    }
  };

  const fetchMedicines = async () => {
    try {
      const response = await axios.get('/api/medicines');
      setMedicines(response.data.data);
    } catch (err) {
      setError('Failed to fetch medicines');
    }
  };

  const fetchPrescription = async (prescriptionId) => {
    try {
      const response = await axios.get(`/api/prescriptions/${prescriptionId}`);
      const prescription = response.data.data;
      setFormData({
        customer: prescription.customer._id,
        doctorName: prescription.doctorName,
        prescriptionDate: prescription.prescriptionDate.split('T')[0],
        medicines: prescription.medicines.map(med => ({
          medicine: med.medicine._id,
          dosage: med.dosage,
          duration: med.duration,
          quantity: med.quantity
        })),
        notes: prescription.notes || ''
      });
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch prescription');
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleMedicineChange = (index, e) => {
    const newMedicines = [...formData.medicines];
    newMedicines[index][e.target.name] = e.target.value;
    setFormData({ ...formData, medicines: newMedicines });
  };

  const addMedicineField = () => {
    setFormData({
      ...formData,
      medicines: [
        ...formData.medicines,
        {
          medicine: '',
          dosage: '',
          duration: '',
          quantity: ''
        }
      ]
    });
  };

  const removeMedicineField = (index) => {
    if (formData.medicines.length > 1) {
      const newMedicines = [...formData.medicines];
      newMedicines.splice(index, 1);
      setFormData({ ...formData, medicines: newMedicines });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      if (isEditing) {
        await axios.put(`/api/prescriptions/${id}`, formData);
      } else {
        await axios.post('/api/prescriptions', formData);
      }
      navigate('/prescriptions');
    } catch (err) {
      setError('Failed to save prescription');
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div className="prescription-form">
      <h2 className="page-title">{isEditing ? 'Edit Prescription' : 'Create New Prescription'}</h2>
      
      <form onSubmit={handleSubmit} className="form-container">
        <div className="form-group">
          <label htmlFor="customer">Customer</label>
          <select
            id="customer"
            name="customer"
            value={formData.customer}
            onChange={handleChange}
            required
          >
            <option value="">Select a customer</option>
            {customers.map((customer) => (
              <option key={customer._id} value={customer._id}>
                {customer.firstName} {customer.lastName}
              </option>
            ))}
          </select>
        </div>
        
        <div className="form-group">
          <label htmlFor="doctorName">Doctor Name</label>
          <input
            type="text"
            id="doctorName"
            name="doctorName"
            value={formData.doctorName}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="prescriptionDate">Prescription Date</label>
          <input
            type="date"
            id="prescriptionDate"
            name="prescriptionDate"
            value={formData.prescriptionDate}
            onChange={handleChange}
            required
          />
        </div>
        
        <h3>Medicines</h3>
        {formData.medicines.map((med, index) => (
          <div key={index} className="medicine-fieldset">
            <div className="form-group">
              <label>Medicine</label>
              <select
                name="medicine"
                value={med.medicine}
                onChange={(e) => handleMedicineChange(index, e)}
                required
              >
                <option value="">Select a medicine</option>
                {medicines.map((medicine) => (
                  <option key={medicine._id} value={medicine._id}>
                    {medicine.name}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label>Dosage</label>
                <input
                  type="text"
                  name="dosage"
                  value={med.dosage}
                  onChange={(e) => handleMedicineChange(index, e)}
                  placeholder="e.g., 1 tablet twice daily"
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Duration</label>
                <input
                  type="text"
                  name="duration"
                  value={med.duration}
                  onChange={(e) => handleMedicineChange(index, e)}
                  placeholder="e.g., 7 days"
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Quantity</label>
                <input
                  type="number"
                  name="quantity"
                  value={med.quantity}
                  onChange={(e) => handleMedicineChange(index, e)}
                  min="1"
                  required
                />
              </div>
            </div>
            
            {formData.medicines.length > 1 && (
              <button
                type="button"
                className="btn btn-danger"
                onClick={() => removeMedicineField(index)}
              >
                Remove Medicine
              </button>
            )}
          </div>
        ))}
        
        <button type="button" className="btn btn-secondary" onClick={addMedicineField}>
          Add Another Medicine
        </button>
        
        <div className="form-group">
          <label htmlFor="notes">Notes</label>
          <textarea
            id="notes"
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows="4"
          ></textarea>
        </div>
        
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {isEditing ? 'Update Prescription' : 'Create Prescription'}
          </button>
          <Link to="/prescriptions" className="btn btn-secondary">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
};

export default PrescriptionForm;