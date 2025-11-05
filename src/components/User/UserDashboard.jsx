import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Dashboard from './Dashboard';
import TransactionHistory from './TransactionHistory';
import WithdrawalRequest from './WithdrawalRequest';
import WithdrawalHistory from './WithdrawalHistory';
import './User.css';

const UserDashboard = () => {
  const { logout, user } = useAuth();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: '🏠', component: Dashboard },
    { path: '/dashboard/transactions', label: 'Transaction History', icon: '📊', component: TransactionHistory },
    { path: '/dashboard/withdraw', label: 'Request Withdrawal', icon: '💸', component: WithdrawalRequest },
    { path: '/dashboard/withdrawal-history', label: 'Withdrawal History', icon: '📋', component: WithdrawalHistory }
  ];

  useEffect(() => {
    const checkScreenSize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      if (mobile) {
        setSidebarOpen(false);
      }
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebarOnMobile = () => {
    if (isMobile) {
      setSidebarOpen(false);
    }
  };

  return (
    <div className="user-dashboard">
      {/* Mobile Overlay */}
      {isMobile && sidebarOpen && (
        <div className="sidebar-overlay" onClick={closeSidebarOnMobile}></div>
      )}

      {/* Sidebar */}
      <div className={`user-sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="user-header">
          <div className="header-content">
            {sidebarOpen && (
              <>
                <h2>User Panel</h2>
                <p>Welcome, {user?.userId}</p>
              </>
            )}
          </div>
        </div>
        
        <nav className="user-nav">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
              onClick={closeSidebarOnMobile}
              title={item.label}
            >
              <span className="nav-icon">{item.icon}</span>
              {sidebarOpen && <span className="nav-label">{item.label}</span>}
            </Link>
          ))}
        </nav>
        
        <button 
          onClick={logout} 
          className="logout-button"
          title="Logout"
        >
          <span className="nav-icon">🚪</span>
          {sidebarOpen && <span>Logout</span>}
        </button>
      </div>
      
      {/* Main Content */}
      <div className={`user-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
        {/* Top Bar */}
        <div className="top-bar">
          <button 
            className="menu-toggle" 
            onClick={toggleSidebar}
            title={sidebarOpen ? 'Close Menu' : 'Open Menu'}
          >
            <span className="hamburger">
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>
          <h1 className="page-title">User Dashboard</h1>
        </div>

        <div className="content-wrapper">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/transactions" element={<TransactionHistory />} />
            <Route path="/withdraw" element={<WithdrawalRequest />} />
            <Route path="/withdrawal-history" element={<WithdrawalHistory />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;