const express = require('express');
const router = express.Router();
const excelHelper = require('../utils/excelHelper');
const path = require('path');

const CONTACTS_FILE = path.join(__dirname, '../../data/contacts.xlsx');

// GET all contacts
router.get('/', async (req, res) => {
  try {
    const contacts = await excelHelper.readExcel(CONTACTS_FILE);
    res.json(contacts);
  } catch (error) {
    console.error('Error reading contacts:', error);
    res.status(500).json({ error: 'Failed to fetch contacts' });
  }
});

// CREATE new contact
router.post('/', async (req, res) => {
  try {
    const contacts = await excelHelper.readExcel(CONTACTS_FILE);
    const newContact = {
      id: Date.now().toString(),
      ...req.body,
      createdAt: new Date().toISOString()
    };
    
    contacts.push(newContact);
    await excelHelper.writeExcel(CONTACTS_FILE, contacts);
    
    res.status(201).json({ 
      success: true, 
      message: 'Contact form submitted successfully!',
      contact: newContact 
    });
  } catch (error) {
    console.error('Error creating contact:', error);
    res.status(500).json({ error: 'Failed to submit contact form' });
  }
});

module.exports = router;

