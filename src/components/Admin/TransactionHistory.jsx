import React, { useState, useEffect } from 'react';
import { adminAPI } from '../../services/api';

const TransactionHistory = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      const response = await adminAPI.getTransactions();
      setTransactions(response.data);
    } catch (error) {
      setError('Failed to fetch transactions');
    } finally {
      setLoading(false);
    }
  };

  const getTransactionTypeLabel = (type) => {
    switch (type) {
      case 'daily_distribution':
        return 'Daily Distribution';
      case 'investment':
        return 'Investment';
      case 'withdrawal':
        return 'Withdrawal';
      default:
        return type;
    }
  };

  if (loading) return <div className="loading">Loading transactions...</div>;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="admin-section">
      <h2>Transaction History</h2>
      
      <div className="stats-cards">
        <div className="stat-card">
          <h3>Total Transactions</h3>
          <p className="stat-number">{transactions.length}</p>
        </div>
        <div className="stat-card">
          <h3>Distributions</h3>
          <p className="stat-number">
            {transactions.filter(t => t.type === 'daily_distribution').length}
          </p>
        </div>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Type</th>
              <th>Details</th>
              <th>Created At</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => (
              <tr key={transaction.id}>
                <td>{transaction.date || 'N/A'}</td>
                <td>
                  <span className={`transaction-type ${transaction.type}`}>
                    {getTransactionTypeLabel(transaction.type)}
                  </span>
                </td>
                <td>
                  {transaction.type === 'daily_distribution' && (
                    <span>Distribution: {transaction.percentage}%</span>
                  )}
                  {transaction.amount && (
                    <span>Amount: ${transaction.amount}</span>
                  )}
                </td>
                <td>{new Date(transaction.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {transactions.length === 0 && (
          <div className="no-data">
            <p>No transactions found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TransactionHistory;