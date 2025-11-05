import React, { useState, useEffect } from 'react';
import { adminAPI } from '../../services/api';

const WithdrawalManagement = () => {
  const [withdrawals, setWithdrawals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchWithdrawals();
  }, []);

  const fetchWithdrawals = async () => {
    try {
      const response = await adminAPI.getWithdrawals();
      setWithdrawals(response.data);
    } catch (error) {
      setError('Failed to fetch withdrawals');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (withdrawalId, newStatus) => {
    try {
      await adminAPI.updateWithdrawal(withdrawalId, newStatus);
      setSuccess(`Withdrawal ${newStatus} successfully!`);
      fetchWithdrawals();
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to update withdrawal');
      setTimeout(() => setError(''), 3000);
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

  const pendingWithdrawals = withdrawals.filter(w => w.status === 'pending');
  const processedWithdrawals = withdrawals.filter(w => w.status !== 'pending');

  if (loading) return <div className="loading">Loading withdrawals...</div>;

  return (
    <div className="admin-section">
      <h2>Withdrawal Management</h2>
      
      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}
      
      <div className="stats-cards">
        <div className="stat-card">
          <h3>Pending Requests</h3>
          <p className="stat-number">{pendingWithdrawals.length}</p>
        </div>
        <div className="stat-card">
          <h3>Total Amount Pending</h3>
          <p className="stat-number">
            ${pendingWithdrawals.reduce((sum, w) => sum + w.amount, 0).toFixed(2)}
          </p>
        </div>
        <div className="stat-card">
          <h3>Total Requests</h3>
          <p className="stat-number">{withdrawals.length}</p>
        </div>
      </div>

      {/* Pending Withdrawals */}
      <div className="table-container">
        <h3>Pending Withdrawal Requests</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>User Name</th>
              <th>Amount</th>
              <th>Request Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {pendingWithdrawals.map((withdrawal) => (
              <tr key={withdrawal.id}>
                <td>{withdrawal.userName}</td>
                <td>${withdrawal.amount.toFixed(2)}</td>
                <td>{new Date(withdrawal.createdAt).toLocaleString()}</td>
                <td>{getStatusBadge(withdrawal.status)}</td>
                <td>
                  <div className="action-buttons">
                    <button
                      onClick={() => handleStatusUpdate(withdrawal.id, 'approved')}
                      className="approve-button"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleStatusUpdate(withdrawal.id, 'rejected')}
                      className="reject-button"
                    >
                      Reject
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {pendingWithdrawals.length === 0 && (
          <div className="no-data">
            <p>No pending withdrawal requests.</p>
          </div>
        )}
      </div>

      {/* Processed Withdrawals */}
      <div className="table-container">
        <h3>Processed Withdrawal Requests</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>User Name</th>
              <th>Amount</th>
              <th>Request Date</th>
              <th>Status</th>
              <th>Updated Date</th>
            </tr>
          </thead>
          <tbody>
            {processedWithdrawals.map((withdrawal) => (
              <tr key={withdrawal.id}>
                <td>{withdrawal.userName}</td>
                <td>${withdrawal.amount.toFixed(2)}</td>
                <td>{new Date(withdrawal.createdAt).toLocaleString()}</td>
                <td>{getStatusBadge(withdrawal.status)}</td>
                <td>
                  {withdrawal.updatedAt 
                    ? new Date(withdrawal.updatedAt).toLocaleString()
                    : 'N/A'
                  }
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {processedWithdrawals.length === 0 && (
          <div className="no-data">
            <p>No processed withdrawal requests.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default WithdrawalManagement;