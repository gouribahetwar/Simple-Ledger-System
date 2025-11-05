import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { readData, writeData } from '../utils/fileHandler.js';
import { sendOTP } from '../utils/emailService.js';

const router = express.Router();

// Store OTPs temporarily (in production, use Redis)
const otpStore = new Map();

// Generate OTP
const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString();

// User Registration
router.post('/register', async (req, res) => {
  try {
    const { name, email, mobile, userId, password, rePassword } = req.body;

    if (password !== rePassword) {
      return res.status(400).json({ message: 'Passwords do not match' });
    }

    const users = await readData('users');
    
    // Check if user already exists
    if (users.find(u => u.email === email || u.userId === userId)) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = {
      id: uuidv4(),
      name,
      email,
      mobile,
      userId,
      password: hashedPassword,
      role: 'user',
      investedAmount: 0,
      dailyEarning: 0,
      monthlyEarning: 0,
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    await writeData('users', users);

    res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Send OTP for login
router.post('/send-otp', async (req, res) => {
  try {
    const { userId, password } = req.body;
    const users = await readData('users');
    
    // Check admin login
    if (userId === 'admin' && password === process.env.ADMIN_PASSWORD) {
      const otp = generateOTP();
      otpStore.set(process.env.ADMIN_EMAIL, { otp, expires: Date.now() + 600000 }); // 10 minutes
      
      // Send email in background (for future use)
      sendOTP(process.env.ADMIN_EMAIL, otp).catch(console.error);
      
      // Return OTP in response for testing (will be removed in production)
      return res.json({ 
        message: 'OTP sent to admin email', 
        email: process.env.ADMIN_EMAIL,
        testOTP: otp // For testing only - remove in production
      });
    }

    // Check user login
    const user = users.find(u => u.userId === userId);
    if (!user || !await bcrypt.compare(password, user.password)) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const otp = generateOTP();
    otpStore.set(user.email, { otp, expires: Date.now() + 600000 }); // 10 minutes
    
    // Send email in background (for future use)
    sendOTP(user.email, otp).catch(console.error);
    
    // Return OTP in response for testing (will be removed in production)
    res.json({ 
      message: 'OTP sent to your email', 
      email: user.email,
      testOTP: otp // For testing only - remove in production
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Verify OTP and login
router.post('/verify-otp', async (req, res) => {
  try {
    const { email, otp, userId } = req.body;
    
    const storedOTP = otpStore.get(email);
    if (!storedOTP || storedOTP.otp !== otp || Date.now() > storedOTP.expires) {
      return res.status(401).json({ message: 'Invalid or expired OTP' });
    }

    otpStore.delete(email);

    let user;
    if (email === process.env.ADMIN_EMAIL) {
      user = { id: 'admin', userId: 'admin', role: 'admin', email };
    } else {
      const users = await readData('users');
      user = users.find(u => u.email === email);
    }

    const token = jwt.sign(
      { id: user.id, userId: user.userId, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({ token, user: { id: user.id, userId: user.userId, role: user.role } });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;