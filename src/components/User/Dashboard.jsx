import React, { useState, useEffect } from 'react';
import { userAPI } from '../../services/api';

const Dashboard = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await userAPI.getProfile();
      setProfile(response.data);
    } catch (error) {
      setError('Failed to fetch profile');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading dashboard...</div>;
  if (error) return <div className="error-message">{error}</div>;
  if (!profile) return <div className="error-message">Profile not found</div>;

  return (
    <div className="user-section">
      <h2>Dashboard</h2>
      
      <div className="profile-card">
        <h3>Profile Information</h3>
        <div className="profile-info">
          <div className="info-item">
            <label>Name:</label>
            <span>{profile.name}</span>
          </div>
          <div className="info-item">
            <label>Email:</label>
            <span>{profile.email}</span>
          </div>
          <div className="info-item">
            <label>Mobile:</label>
            <span>{profile.mobile}</span>
          </div>
          <div className="info-item">
            <label>User ID:</label>
            <span>{profile.userId}</span>
          </div>
          <div className="info-item">
            <label>Member Since:</label>
            <span>{new Date(profile.createdAt).toLocaleDateString()}</span>
          </div>
        </div>
      </div>

      <div className="earnings-cards">
        <div className="earning-card invested">
          <div className="card-icon">💰</div>
          <div className="card-content">
            <h3>Invested Amount</h3>
            <p className="amount">${profile.investedAmount.toFixed(2)}</p>
          </div>
        </div>
        
        <div className="earning-card daily">
          <div className="card-icon">📈</div>
          <div className="card-content">
            <h3>Daily Earning</h3>
            <p className="amount">${profile.dailyEarning.toFixed(2)}</p>
          </div>
        </div>
        
        <div className="earning-card monthly">
          <div className="card-icon">📊</div>
          <div className="card-content">
            <h3>Monthly Earning</h3>
            <p className="amount">${profile.monthlyEarning.toFixed(2)}</p>
          </div>
        </div>
      </div>

      <div className="quick-stats">
        <h3>Quick Statistics</h3>
        <div className="stats-grid">
          <div className="stat-item">
            <label>Daily ROI:</label>
            <span className="stat-value">
              {profile.investedAmount > 0 
                ? ((profile.dailyEarning / profile.investedAmount) * 100).toFixed(2) + '%'
                : '0%'
              }
            </span>
          </div>
          <div className="stat-item">
            <label>Monthly ROI:</label>
            <span className="stat-value">
              {profile.investedAmount > 0 
                ? ((profile.monthlyEarning / profile.investedAmount) * 100).toFixed(2) + '%'
                : '0%'
              }
            </span>
          </div>
          <div className="stat-item">
            <label>Available for Withdrawal:</label>
            <span className="stat-value withdrawal-amount">
              ${profile.dailyEarning.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      <div className="dashboard-actions">
        <h3>Quick Actions</h3>
        <div className="action-buttons">
          <button 
            className="action-button withdraw"
            onClick={() => window.location.href = '/dashboard/withdraw'}
            disabled={profile.dailyEarning <= 0}
          >
            Request Withdrawal
          </button>
          <button 
            className="action-button history"
            onClick={() => window.location.href = '/dashboard/transactions'}
          >
            View Transactions
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;