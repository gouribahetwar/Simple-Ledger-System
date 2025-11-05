import React, { useState } from 'react';
import { adminAPI } from '../../services/api';

const FundsDistribution = () => {
  const [percentage, setPercentage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      await adminAPI.distributeFunds(parseFloat(percentage));
      setSuccess('Funds distributed successfully to all users!');
      setPercentage('');
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to distribute funds');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-section">
      <h2>Daily Funds Distribution</h2>
      
      <div className="form-card">
        <h3>Distribute Daily Earnings</h3>
        <p className="info-text">
          Enter the percentage of invested amount to distribute as daily earnings to all users.
        </p>
        
        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Distribution Percentage (%):</label>
            <input
              type="number"
              value={percentage}
              onChange={(e) => setPercentage(e.target.value)}
              required
              min="0"
              max="100"
              step="0.01"
              placeholder="Enter percentage (e.g., 2.5 for 2.5%)"
            />
          </div>
          
          <div className="distribution-example">
            <h4>Example:</h4>
            <p>If a user has invested $1000 and you set 2.5%:</p>
            <p>Daily earning = $1000 × 2.5% = $25</p>
          </div>
          
          <button type="submit" disabled={loading} className="submit-button distribute-button">
            {loading ? 'Distributing...' : 'Distribute Funds'}
          </button>
        </form>
      </div>
      
      <div className="distribution-info">
        <h3>Distribution Rules</h3>
        <ul>
          <li>Distribution can only be done once per day</li>
          <li>Percentage is applied to each user's invested amount</li>
          <li>Earnings are added to both daily and monthly totals</li>
          <li>All users with invested amounts will receive earnings</li>
        </ul>
      </div>
    </div>
  );
};

export default FundsDistribution;