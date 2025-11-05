import React, { useState, useEffect } from 'react';
import { userAPI } from '../../services/api';

const WithdrawalRequest = () => {
  const [profile, setProfile] = useState(null);
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await userAPI.getProfile();
      setProfile(response.data);
    } catch (error) {
      setError('Failed to fetch profile');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    const withdrawalAmount = parseFloat(amount);
    
    if (withdrawalAmount <= 0) {
      setError('Please enter a valid amount');
      setLoading(false);
      return;
    }

    if (withdrawalAmount > profile.dailyEarning) {
      setError('Insufficient balance for withdrawal');
      setLoading(false);
      return;
    }

    try {
      await userAPI.requestWithdrawal(withdrawalAmount);
      setSuccess('Withdrawal request submitted successfully! Admin will review your request.');
      setAmount('');
      fetchProfile(); // Refresh profile data
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to submit withdrawal request');
    } finally {
      setLoading(false);
    }
  };

  const handleMaxAmount = () => {
    if (profile) {
      setAmount(profile.dailyEarning.toString());
    }
  };

  if (!profile) return <div className="loading">Loading...</div>;

  return (
    <div className="user-section">
      <h2>Request Withdrawal</h2>
      
      <div className="balance-card">
        <h3>Available Balance</h3>
        <div className="balance-amount">
          ${profile.dailyEarning.toFixed(2)}
        </div>
        <p className="balance-note">
          You can withdraw from your daily earnings balance
        </p>
      </div>

      <div className="form-card">
        <h3>Withdrawal Request</h3>
        
        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Withdrawal Amount ($):</label>
            <div className="amount-input-group">
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
                min="0"
                max={profile.dailyEarning}
                step="0.01"
                placeholder="Enter amount to withdraw"
              />
              <button
                type="button"
                onClick={handleMaxAmount}
                className="max-button"
                disabled={profile.dailyEarning <= 0}
              >
                Max
              </button>
            </div>
            <small className="form-help">
              Maximum withdrawal: ${profile.dailyEarning.toFixed(2)}
            </small>
          </div>
          
          <div className="withdrawal-info">
            <h4>Withdrawal Information:</h4>
            <ul>
              <li>Withdrawal requests are processed by admin</li>
              <li>Processing time: 1-3 business days</li>
              <li>You can only withdraw from your daily earnings</li>
              <li>Minimum withdrawal amount: $1.00</li>
            </ul>
          </div>
          
          <button 
            type="submit" 
            disabled={loading || profile.dailyEarning <= 0} 
            className="submit-button withdrawal-button"
          >
            {loading ? 'Submitting Request...' : 'Request Withdrawal'}
          </button>
          
          {profile.dailyEarning <= 0 && (
            <p className="no-balance-message">
              You don't have any earnings available for withdrawal.
            </p>
          )}
        </form>
      </div>

      <div className="recent-withdrawals">
        <h3>Need Help?</h3>
        <div className="help-info">
          <p>If you have any questions about withdrawals, please contact the admin.</p>
          <p>You can check your withdrawal history in the "Withdrawal History" section.</p>
        </div>
      </div>
    </div>
  );
};

export default WithdrawalRequest;