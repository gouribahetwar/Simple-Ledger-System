import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import UsersList from './UsersList';
import PackageManagement from './PackageManagement';
import FundsDistribution from './FundsDistribution';
import TransactionHistory from './TransactionHistory';
import WithdrawalManagement from './WithdrawalManagement';
import './Admin.css';

const AdminDashboard = () => {
  const { logout } = useAuth();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  const menuItems = [
    { path: '/admin/users', label: 'Users List', icon: '👥', component: UsersList },
    { path: '/admin/packages', label: 'Package Management', icon: '📦', component: PackageManagement },
    { path: '/admin/funds', label: 'Funds Distribution', icon: '💰', component: FundsDistribution },
    { path: '/admin/transactions', label: 'Transaction History', icon: '📊', component: TransactionHistory },
    { path: '/admin/withdrawals', label: 'Withdrawal Management', icon: '💳', component: WithdrawalManagement }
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
    <div className="admin-dashboard">
      {/* Mobile Overlay */}
      {isMobile && sidebarOpen && (
        <div className="sidebar-overlay" onClick={closeSidebarOnMobile}></div>
      )}

      {/* Sidebar */}
      <div className={`admin-sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="admin-header">
          <div className="header-content">
            {sidebarOpen && (
              <>
                <h2>Admin Panel</h2>
                <p>Simple Ledger System</p>
              </>
            )}
          </div>
        </div>
        
        <nav className="admin-nav">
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
      <div className={`admin-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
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
          <h1 className="page-title">Admin Dashboard</h1>
        </div>

        <div className="content-wrapper">
          <Routes>
            <Route path="/" element={<UsersList />} />
            <Route path="/users" element={<UsersList />} />
            <Route path="/packages" element={<PackageManagement />} />
            <Route path="/funds" element={<FundsDistribution />} />
            <Route path="/transactions" element={<TransactionHistory />} />
            <Route path="/withdrawals" element={<WithdrawalManagement />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;