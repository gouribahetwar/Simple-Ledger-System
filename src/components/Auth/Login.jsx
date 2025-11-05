import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { authAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import './Auth.css';

const Login = () => {
  const [step, setStep] = useState(1); // 1: credentials, 2: OTP
  const [formData, setFormData] = useState({
    userId: '',
    password: '',
    otp: '',
    email: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showOTPPopup, setShowOTPPopup] = useState(false);
  const [testOTP, setTestOTP] = useState('');
  const [countdown, setCountdown] = useState(0);
  const { login } = useAuth();

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSendOTP = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await authAPI.sendOTP({
        userId: formData.userId,
        password: formData.password
      });
      
      setFormData({ ...formData, email: response.data.email });
      
      // Show OTP popup for testing (remove in production)
      if (response.data.testOTP) {
        setTestOTP(response.data.testOTP);
        setShowOTPPopup(true);
        setCountdown(25);
        
        // Start countdown timer
        const timer = setInterval(() => {
          setCountdown(prev => {
            if (prev <= 1) {
              clearInterval(timer);
              setShowOTPPopup(false);
              return 0;
            }
            return prev - 1;
          });
        }, 1000);
      }
      
      setStep(2);
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await authAPI.verifyOTP({
        email: formData.email,
        otp: formData.otp,
        userId: formData.userId
      });
      
      login(response.data.token, response.data.user);
    } catch (error) {
      setError(error.response?.data?.message || 'Invalid OTP');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      {/* OTP Popup for Testing */}
      {showOTPPopup && (
        <div className="otp-popup-overlay">
          <div className="otp-popup">
            <h3>🔐 Test OTP (Development Mode)</h3>
            <div className="otp-display">
              <span className="otp-code">{testOTP}</span>
            </div>
            <p className="otp-timer">Auto-close in: {countdown}s</p>
            <p className="otp-note">
              📧 OTP also sent to email for future use
            </p>
            <button 
              onClick={() => setShowOTPPopup(false)}
              className="close-popup-btn"
            >
              Close
            </button>
          </div>
        </div>
      )}

      <div className="auth-card">
        <h2>Simple Ledger System</h2>
        <h3>{step === 1 ? 'Login' : 'Enter OTP'}</h3>
        
        {error && <div className="error-message">{error}</div>}
        
        {step === 1 ? (
          <form onSubmit={handleSendOTP}>
            <div className="form-group">
              <label>User ID:</label>
              <input
                type="text"
                name="userId"
                value={formData.userId}
                onChange={handleInputChange}
                required
                placeholder="Enter your User ID or 'admin'"
              />
            </div>
            
            <div className="form-group">
              <label>Password:</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                required
                placeholder="Enter your password"
              />
            </div>
            
            <button type="submit" disabled={loading} className="auth-button">
              {loading ? 'Sending OTP...' : 'Send OTP'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOTP}>
            <div className="form-group">
              <label>OTP sent to: {formData.email}</label>
              <input
                type="text"
                name="otp"
                value={formData.otp}
                onChange={handleInputChange}
                required
                placeholder="Enter 6-digit OTP"
                maxLength="6"
              />
            </div>
            
            <button type="submit" disabled={loading} className="auth-button">
              {loading ? 'Verifying...' : 'Verify OTP'}
            </button>
            
            <button 
              type="button" 
              onClick={() => setStep(1)} 
              className="back-button"
            >
              Back to Login
            </button>
          </form>
        )}
        
        <div className="auth-links">
          <p>Don't have an account? <Link to="/register">Register here</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Login;