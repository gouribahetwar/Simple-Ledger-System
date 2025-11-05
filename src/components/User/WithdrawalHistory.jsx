import React, { useState, useEffect } from 'react';
import { userAPI } from '../../services/api';

const WithdrawalHistory = () => {
  const [withdrawals, setWithdrawals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchWithdrawals();
  }, []);

  const fetchWithdrawals = async () => {
    try {
      const response = await userAPI.getWithdrawals();
      setWithdrawals(response.data);
    } catch (error) {
      setError('Failed to fetch withdrawal history');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const statusClasses = {
      pending: 'status-pending',
      approved: 'status-approved',
      rejected: 'status-rejected'
    };
    
    return (
      <span className={`status-badge ${statusClasses[status]}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const getStatusMessage = (status) => {
    switch (status) {
      case 'pending':
        return 'Your withdrawal request is being reviewed by admin.';
      case 'approved':
        return 'Your withdrawal has been approved and processed.';
      case 'rejected':
        return 'Your withdrawal request was rejected. Contact admin for details.';
      default:
        return '';
    }
  };

  const totalRequested = withdrawals.reduce((sum, w) => sum + w.amount, 0);
  const approvedAmount = withdrawals
    .filter(w => w.status === 'approved')
    .reduce((sum, w) => sum + w.amount, 0);
  const pendingAmount = withdrawals
    .filter(w => w.status === 'pending')
    .reduce((sum, w) => sum + w.amount, 0);

  if (loading) return <div className="loading">Loading withdrawal history...</div>;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="user-section">
      <h2>Withdrawal History</h2>
      
      <div className="stats-cards">
        <div className="stat-card">
          <h3>Total Requested</h3>
          <p className="stat-number">${totalRequested.toFixed(2)}</p>
        </div>
        <div className="stat-card">
          <h3>Approved</h3>
          <p className="stat-number approved">${approvedAmount.toFixed(2)}</p>
        </div>
        <div className="stat-card">
          <h3>Pending</h3>
          <p className="stat-number pending">${pendingAmount.toFixed(2)}</p>
        </div>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Amount</th>
              <th>Request Date</th>
              <th>Status</th>
              <th>Updated Date</th>
              <th>Message</th>
            </tr>
          </thead>
          <tbody>
            {withdrawals.map((withdrawal) => (
              <tr key={withdrawal.id}>
                <td className="amount-cell">
                  ${withdrawal.amount.toFixed(2)}
                </td>
                <td>{new Date(withdrawal.createdAt).toLocaleString()}</td>
                <td>{getStatusBadge(withdrawal.status)}</td>
                <td>
                  {withdrawal.updatedAt 
                    ? new Date(withdrawal.updatedAt).toLocaleString()
                    : 'N/A'
                  }
                </td>
                <td className="message-cell">
                  {getStatusMessage(withdrawal.status)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {withdrawals.length === 0 && (
          <div className="no-data">
            <p>No withdrawal requests found.</p>
            <p>Your withdrawal history will appear here once you make a request.</p>
            <button 
              className="action-button"
              onClick={() => window.location.href = '/dashboard/withdraw'}
            >
              Make Your First Withdrawal Request
            </button>
          </div>
        )}
      </div>

      {withdrawals.length > 0 && (
        <div className="withdrawal-summary">
          <h3>Summary</h3>
          <div className="summary-grid">
            <div className="summary-item">
              <label>Total Requests:</label>
              <span>{withdrawals.length}</span>
            </div>
            <div className="summary-item">
              <label>Approved Requests:</label>
              <span>{withdrawals.filter(w => w.status === 'approved').length}</span>
            </div>
            <div className="summary-item">
              <label>Pending Requests:</label>
              <span>{withdrawals.filter(w => w.status === 'pending').length}</span>
            </div>
            <div className="summary-item">
              <label>Rejected Requests:</label>
              <span>{withdrawals.filter(w => w.status === 'rejected').length}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WithdrawalHistory;