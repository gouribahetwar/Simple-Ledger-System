import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import { readData, writeData } from '../utils/fileHandler.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Apply authentication middleware
router.use(authenticateToken);

// Get user profile
router.get('/profile', async (req, res) => {
  try {
    const users = await readData('users');
    const user = users.find(u => u.id === req.user.id);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const { password, ...userProfile } = user;
    res.json(userProfile);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get user transactions
router.get('/transactions', async (req, res) => {
  try {
    const transactions = await readData('transactions');
    const userTransactions = transactions.filter(t => t.userId === req.user.id);
    res.json(userTransactions);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Request withdrawal
router.post('/withdraw', async (req, res) => {
  try {
    const { amount } = req.body;
    const users = await readData('users');
    const withdrawals = await readData('withdrawals');
    
    const user = users.find(u => u.id === req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (user.dailyEarning < amount) {
      return res.status(400).json({ message: 'Insufficient balance' });
    }

    const withdrawalRequest = {
      id: uuidv4(),
      userId: req.user.id,
      userName: user.name,
      amount: parseFloat(amount),
      status: 'pending',
      createdAt: new Date().toISOString()
    };

    withdrawals.push(withdrawalRequest);
    await writeData('withdrawals', withdrawals);

    res.status(201).json({ message: 'Withdrawal request submitted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get user withdrawal history
router.get('/withdrawals', async (req, res) => {
  try {
    const withdrawals = await readData('withdrawals');
    const userWithdrawals = withdrawals.filter(w => w.userId === req.user.id);
    res.json(userWithdrawals);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;