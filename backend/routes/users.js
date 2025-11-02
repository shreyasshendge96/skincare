const express = require('express');
const router = express.Router();
const excelHelper = require('../utils/excelHelper');
const bcrypt = require('bcryptjs');
const path = require('path');

const USERS_FILE = path.join(__dirname, '../../data/users.xlsx');

// GET all users
router.get('/', async (req, res) => {
  try {
    const users = await excelHelper.readExcel(USERS_FILE);
    // Don't send passwords
    const safeUsers = users.map(({ password, ...user }) => user);
    res.json(safeUsers);
  } catch (error) {
    console.error('Error reading users:', error);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// GET user by ID
router.get('/:id', async (req, res) => {
  try {
    const users = await excelHelper.readExcel(USERS_FILE);
    const user = users.find(u => u.id === req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    const { password, ...safeUser } = user;
    res.json(safeUser);
  } catch (error) {
    console.error('Error reading user:', error);
    res.status(500).json({ error: 'Failed to fetch user' });
  }
});

// CREATE new user
router.post('/', async (req, res) => {
  try {
    const users = await excelHelper.readExcel(USERS_FILE);
    
    // Check if username or email already exists
    const existingUser = users.find(
      u => u.username === req.body.username || u.email === req.body.email
    );
    
    if (existingUser) {
      return res.status(400).json({ error: 'Username or email already exists' });
    }
    
    // Hash password
    const hashedPassword = await bcrypt.hash(req.body.password, 10);
    
    const newUser = {
      id: Date.now().toString(),
      ...req.body,
      password: hashedPassword,
      role: req.body.role || 'doctor',
      createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    await excelHelper.writeExcel(USERS_FILE, users);
    
    const { password, ...safeUser } = newUser;
    res.status(201).json({ 
      success: true, 
      message: 'User created successfully',
      user: safeUser 
    });
  } catch (error) {
    console.error('Error creating user:', error);
    res.status(500).json({ error: 'Failed to create user' });
  }
});

// UPDATE user
router.put('/:id', async (req, res) => {
  try {
    const users = await excelHelper.readExcel(USERS_FILE);
    const index = users.findIndex(u => u.id === req.params.id);
    
    if (index === -1) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    const updateData = { ...req.body };
    
    // If password is being updated, hash it
    if (updateData.password) {
      updateData.password = await bcrypt.hash(updateData.password, 10);
    }
    
    users[index] = {
      ...users[index],
      ...updateData,
      updatedAt: new Date().toISOString()
    };
    
    await excelHelper.writeExcel(USERS_FILE, users);
    
    const { password, ...safeUser } = users[index];
    res.json({ 
      success: true, 
      message: 'User updated successfully',
      user: safeUser 
    });
  } catch (error) {
    console.error('Error updating user:', error);
    res.status(500).json({ error: 'Failed to update user' });
  }
});

// DELETE user
router.delete('/:id', async (req, res) => {
  try {
    const users = await excelHelper.readExcel(USERS_FILE);
    const filteredUsers = users.filter(u => u.id !== req.params.id);
    
    if (filteredUsers.length === users.length) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    await excelHelper.writeExcel(USERS_FILE, filteredUsers);
    res.json({ success: true, message: 'User deleted successfully' });
  } catch (error) {
    console.error('Error deleting user:', error);
    res.status(500).json({ error: 'Failed to delete user' });
  }
});

module.exports = router;

