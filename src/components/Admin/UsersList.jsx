import React, { useState, useEffect } from 'react';
import { adminAPI } from '../../services/api';

const UsersList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await adminAPI.getUsers();
      setUsers(response.data);
    } catch (error) {
      setError('Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading users...</div>;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="admin-section">
      <h2>All Users</h2>
      
      <div className="stats-cards">
        <div className="stat-card">
          <h3>Total Users</h3>
          <p className="stat-number">{users.length}</p>
        </div>
        <div className="stat-card">
          <h3>Total Invested</h3>
          <p className="stat-number">
            ${users.reduce((sum, user) => sum + user.investedAmount, 0).toFixed(2)}
          </p>
        </div>
        <div className="stat-card">
          <h3>Total Earnings</h3>
          <p className="stat-number">
            ${users.reduce((sum, user) => sum + user.dailyEarning, 0).toFixed(2)}
          </p>
        </div>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>User ID</th>
              <th>Mobile</th>
              <th>Invested Amount</th>
              <th>Daily Earning</th>
              <th>Monthly Earning</th>
              <th>Joined Date</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.userId}</td>
                <td>{user.mobile}</td>
                <td>${user.investedAmount.toFixed(2)}</td>
                <td>${user.dailyEarning.toFixed(2)}</td>
                <td>${user.monthlyEarning.toFixed(2)}</td>
                <td>{new Date(user.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UsersList;