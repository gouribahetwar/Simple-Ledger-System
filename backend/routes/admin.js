import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import { readData, writeData } from '../utils/fileHandler.js';
import { authenticateToken, isAdmin } from '../middleware/auth.js';

const router = express.Router();

// Apply authentication middleware
router.use(authenticateToken);
router.use(isAdmin);

// Get all users
router.get('/users', async (req, res) => {
  try {
    const users = await readData('users');
    const sanitizedUsers = users.map(({ password, ...user }) => user);
    res.json(sanitizedUsers);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Add package
router.post('/packages', async (req, res) => {
  try {
    const { amount, timeFrame } = req.body;
    const packages = await readData('packages');
    
    const newPackage = {
      id: uuidv4(),
      amount: parseFloat(amount),
      userShare: 60, // 60% for user
      adminShare: 40, // 40% for admin
      timeFrame,
      createdAt: new Date().toISOString()
    };

    packages.push(newPackage);
    await writeData('packages', packages);

    res.status(201).json({ message: 'Package added successfully', package: newPackage });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all packages
router.get('/packages', async (req, res) => {
  try {
    const packages = await readData('packages');
    res.json(packages);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Daily funds distribution
router.post('/distribute-funds', async (req, res) => {
  try {
    const { percentage } = req.body;
    const users = await readData('users');
    const transactions = await readData('transactions');

    const distributionDate = new Date().toISOString().split('T')[0];
    
    // Check if distribution already done today
    const todayDistribution = transactions.find(t => 
      t.type === 'daily_distribution' && t.date === distributionDate
    );

    if (todayDistribution) {
      return res.status(400).json({ message: 'Distribution already done for today' });
    }

    const updatedUsers = users.map(user => {
      if (user.investedAmount > 0) {
        const dailyEarning = (user.investedAmount * percentage) / 100;
        return {
          ...user,
          dailyEarning: user.dailyEarning + dailyEarning,
          monthlyEarning: user.monthlyEarning + dailyEarning
        };
      }
      return user;
    });

    // Record distribution transaction
    const distributionTransaction = {
      id: uuidv4(),
      type: 'daily_distribution',
      percentage,
      date: distributionDate,
      createdAt: new Date().toISOString()
    };

    transactions.push(distributionTransaction);
    
    await writeData('users', updatedUsers);
    await writeData('transactions', transactions);

    res.json({ message: 'Funds distributed successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get transaction history
router.get('/transactions', async (req, res) => {
  try {
    const transactions = await readData('transactions');
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get withdrawal requests
router.get('/withdrawals', async (req, res) => {
  try {
    const withdrawals = await readData('withdrawals');
    res.json(withdrawals);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update withdrawal status
router.put('/withdrawals/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    const withdrawals = await readData('withdrawals');
    const withdrawalIndex = withdrawals.findIndex(w => w.id === id);
    
    if (withdrawalIndex === -1) {
      return res.status(404).json({ message: 'Withdrawal request not found' });
    }

    withdrawals[withdrawalIndex].status = status;
    withdrawals[withdrawalIndex].updatedAt = new Date().toISOString();

    await writeData('withdrawals', withdrawals);
    res.json({ message: 'Withdrawal status updated successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;