import React from 'react';
import './Dashboard.css';

const Dashboard = () => {
  const stats = [
    {
      title: 'Medicines',
      value: '128',
      description: 'Total medicines in inventory',
      color: '#007bff',
      icon: '💊'
    },
    {
      title: 'Suppliers',
      value: '24',
      description: 'Active suppliers',
      color: '#28a745',
      icon: '🚚'
    },
    {
      title: 'Customers',
      value: '1,240',
      description: 'Registered customers',
      color: '#ffc107',
      icon: '👥'
    },
    {
      title: 'Prescriptions',
      value: '89',
      description: 'Prescriptions this month',
      color: '#dc3545',
      icon: '📝'
    }
  ];

  const recentActivities = [
    { id: 1, text: 'New medicine added: Paracetamol 500mg', time: '2 hours ago' },
    { id: 2, text: 'Prescription created for John Smith', time: '5 hours ago' },
    { id: 3, text: 'Order placed with MedSupply Ltd.', time: '1 day ago' },
    { id: 4, text: 'Inventory updated for Amoxicillin', time: '2 days ago' },
    { id: 5, text: 'New customer registered: Sarah Johnson', time: '3 days ago' }
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2 className="page-title">Pharmacy Dashboard</h2>
        <p className="page-subtitle">Welcome to your pharmacy management system</p>
      </div>
      
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div className="stat-card" key={index}>
            <div className="stat-icon" style={{ backgroundColor: `${stat.color}20`, color: stat.color }}>
              {stat.icon}
            </div>
            <div className="stat-content">
              <h3>{stat.title}</h3>
              <p className="stat-number" style={{ color: stat.color }}>{stat.value}</p>
              <p className="stat-description">{stat.description}</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="dashboard-sections">
        <div className="recent-activity">
          <div className="section-header">
            <h3>Recent Activity</h3>
            <button className="view-all-btn">View All</button>
          </div>
          <ul className="activity-list">
            {recentActivities.map((activity) => (
              <li key={activity.id} className="activity-item">
                <div className="activity-content">
                  <p className="activity-text">{activity.text}</p>
                  <p className="activity-time">{activity.time}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="quick-actions">
          <div className="section-header">
            <h3>Quick Actions</h3>
          </div>
          <div className="actions-grid">
            <button className="action-card">
              <span className="action-icon">➕</span>
              <span>Add Medicine</span>
            </button>
            <button className="action-card">
              <span className="action-icon">📋</span>
              <span>New Prescription</span>
            </button>
            <button className="action-card">
              <span className="action-icon">👤</span>
              <span>Add Customer</span>
            </button>
            <button className="action-card">
              <span className="action-icon">📦</span>
              <span>Add Supplier</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;