import React, { useState, useEffect } from 'react';
import { adminAPI } from '../../services/api';

const PackageManagement = () => {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({
    amount: '',
    timeFrame: 'daily'
  });

  useEffect(() => {
    fetchPackages();
  }, []);

  const fetchPackages = async () => {
    try {
      const response = await adminAPI.getPackages();
      setPackages(response.data);
    } catch (error) {
      setError('Failed to fetch packages');
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      await adminAPI.addPackage(formData);
      setSuccess('Package added successfully!');
      setFormData({ amount: '', timeFrame: 'daily' });
      fetchPackages();
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to add package');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-section">
      <h2>Package Management</h2>
      
      <div className="form-card">
        <h3>Add New Package</h3>
        
        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Amount ($):</label>
              <input
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleInputChange}
                required
                min="0"
                step="0.01"
                placeholder="Enter package amount"
              />
            </div>
            
            <div className="form-group">
              <label>Time Frame:</label>
              <select
                name="timeFrame"
                value={formData.timeFrame}
                onChange={handleInputChange}
                required
              >
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
              </select>
            </div>
          </div>
          
          <div className="package-info">
            <p><strong>Distribution:</strong> User gets 60%, Admin gets 40%</p>
          </div>
          
          <button type="submit" disabled={loading} className="submit-button">
            {loading ? 'Adding Package...' : 'Add Package'}
          </button>
        </form>
      </div>

      <div className="table-container">
        <h3>Existing Packages</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Amount</th>
              <th>User Share (60%)</th>
              <th>Admin Share (40%)</th>
              <th>Time Frame</th>
              <th>Created Date</th>
            </tr>
          </thead>
          <tbody>
            {packages.map((pkg) => (
              <tr key={pkg.id}>
                <td>${pkg.amount.toFixed(2)}</td>
                <td>${(pkg.amount * 0.6).toFixed(2)}</td>
                <td>${(pkg.amount * 0.4).toFixed(2)}</td>
                <td className="capitalize">{pkg.timeFrame}</td>
                <td>{new Date(pkg.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PackageManagement;