// Mock data service for demonstration purposes when MongoDB is not available

const mockMedicines = [
  {
    _id: '1',
    name: 'Paracetamol',
    description: 'Pain reliever and fever reducer',
    price: 5.99,
    quantity: 100,
    expiryDate: '2025-12-31',
    supplier: '1',
    category: 'otc',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    _id: '2',
    name: 'Amoxicillin',
    description: 'Antibiotic used to treat bacterial infections',
    price: 12.50,
    quantity: 50,
    expiryDate: '2024-06-30',
    supplier: '2',
    category: 'prescription',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

const mockSuppliers = [
  {
    _id: '1',
    name: 'MedSupply Ltd.',
    email: 'info@medsupply.com',
    phone: '+1234567890',
    address: {
      street: '123 Medical Drive',
      city: 'Healthville',
      state: 'CA',
      zipCode: '90210',
      country: 'USA'
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    _id: '2',
    name: 'PharmaCorp',
    email: 'orders@pharmacorp.com',
    phone: '+1987654321',
    address: {
      street: '456 Pharmacy Lane',
      city: 'Medicity',
      state: 'NY',
      zipCode: '10001',
      country: 'USA'
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

const mockCustomers = [
  {
    _id: '1',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+1555123456',
    dateOfBirth: '1980-01-15',
    address: {
      street: '789 Main Street',
      city: 'Anytown',
      state: 'TX',
      zipCode: '75001',
      country: 'USA'
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

const mockPrescriptions = [
  {
    _id: '1',
    customer: mockCustomers[0],
    doctorName: 'Dr. Smith',
    prescriptionDate: new Date().toISOString(),
    medicines: [
      {
        medicine: mockMedicines[1],
        dosage: '1 capsule three times daily',
        duration: '7 days',
        quantity: 21
      }
    ],
    notes: 'Take with food',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

module.exports = {
  mockMedicines,
  mockSuppliers,
  mockCustomers,
  mockPrescriptions
};