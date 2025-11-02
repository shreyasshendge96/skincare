const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const excelHelper = require('../utils/excelHelper');
const path = require('path');

const USERS_FILE = path.join(__dirname, '../../data/users.xlsx');
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// ============================================================================
// CREDENTIALS STORAGE LOCATION
// ============================================================================
// All user credentials (username, email, hashed passwords) are stored in:
// File: data/users.xlsx
// 
// To manually change credentials:
// 1. Open data/users.xlsx in Excel
// 2. Update username or password field (passwords are bcrypt hashed)
// 3. To change password manually, you need to hash it first using bcrypt
//    OR use the "Change Password" feature in Admin/Doctor Dashboard
//
// Default credentials (created on first run):
// - Admin: username='admin', password='admin123' (hashed)
// - Doctor: username='doctor', password='doctor123' (hashed)
// ============================================================================

// Initialize default admin user if no users exist
async function initializeDefaultUsers() {
  try {
    const users = await excelHelper.readExcel(USERS_FILE);
    
    // Only initialize if no users exist
    if (users.length === 0) {
      // Default Admin Credentials
      // Username: admin
      // Password: admin123 (stored as bcrypt hash)
      const hashedPassword = await bcrypt.hash('admin123', 10);
      const defaultAdmin = {
        id: '1',
        username: 'admin',
        email: 'admin@drsalakki.com',
        password: hashedPassword, // Stored in data/users.xlsx
        role: 'admin',
        fullName: 'Administrator',
        createdAt: new Date().toISOString()
      };
      
      // Default Doctor Credentials
      // Username: doctor
      // Password: doctor123 (stored as bcrypt hash)
      const hashedDocPassword = await bcrypt.hash('doctor123', 10);
      const defaultDoctor = {
        id: '2',
        username: 'doctor',
        email: 'doctor@drsalakki.com',
        password: hashedDocPassword, // Stored in data/users.xlsx
        role: 'doctor',
        fullName: 'Dr. Salakki',
        createdAt: new Date().toISOString()
      };
      
      await excelHelper.writeExcel(USERS_FILE, [defaultAdmin, defaultDoctor]);
      console.log('✅ Default users initialized in data/users.xlsx');
    }
  } catch (error) {
    console.error('Error initializing users:', error);
  }
}

// Initialize on startup
initializeDefaultUsers();

// LOGIN
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required' });
    }
    
    const users = await excelHelper.readExcel(USERS_FILE);
    const user = users.find(u => u.username === username || u.email === username);
    
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    const isValidPassword = await bcrypt.compare(password, user.password);
    
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    const token = jwt.sign(
      { id: user.id, username: user.username, role: user.role },
      JWT_SECRET,
      { expiresIn: '24h' }
    );
    
    const { password: _, ...safeUser } = user;
    
    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: safeUser
    });
  } catch (error) {
    console.error('Error during login:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

// VERIFY TOKEN (middleware helper)
function verifyToken(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }
  
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid token' });
  }
}

// CHANGE PASSWORD
router.post('/change-password', verifyToken, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const userId = req.user.id;
    
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ error: 'Current and new passwords are required' });
    }
    
    const users = await excelHelper.readExcel(USERS_FILE);
    const userIndex = users.findIndex(u => u.id === userId);
    
    if (userIndex === -1) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    const isValidPassword = await bcrypt.compare(currentPassword, users[userIndex].password);
    
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Current password is incorrect' });
    }
    
    const hashedNewPassword = await bcrypt.hash(newPassword, 10);
    users[userIndex].password = hashedNewPassword;
    users[userIndex].updatedAt = new Date().toISOString();
    
    await excelHelper.writeExcel(USERS_FILE, users);
    
    res.json({ success: true, message: 'Password changed successfully' });
  } catch (error) {
    console.error('Error changing password:', error);
    res.status(500).json({ error: 'Failed to change password' });
  }
});

// Export verifyToken for use in other routes
router.verifyToken = verifyToken;

module.exports = router;

