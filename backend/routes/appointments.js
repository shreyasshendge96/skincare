const express = require('express');
const router = express.Router();
const excelHelper = require('../utils/excelHelper');
const path = require('path');

const APPOINTMENTS_FILE = path.join(__dirname, '../../data/appointments.xlsx');

// GET all appointments
router.get('/', async (req, res) => {
  try {
    const appointments = await excelHelper.readExcel(APPOINTMENTS_FILE);
    res.json(appointments);
  } catch (error) {
    console.error('Error reading appointments:', error);
    res.status(500).json({ error: 'Failed to fetch appointments' });
  }
});

// GET appointment by ID
router.get('/:id', async (req, res) => {
  try {
    const appointments = await excelHelper.readExcel(APPOINTMENTS_FILE);
    const appointment = appointments.find(apt => apt.id === req.params.id);
    if (!appointment) {
      return res.status(404).json({ error: 'Appointment not found' });
    }
    res.json(appointment);
  } catch (error) {
    console.error('Error reading appointment:', error);
    res.status(500).json({ error: 'Failed to fetch appointment' });
  }
});

// CREATE new appointment
router.post('/', async (req, res) => {
  try {
    const appointments = await excelHelper.readExcel(APPOINTMENTS_FILE);
    const newAppointment = {
      id: Date.now().toString(),
      ...req.body,
      status: 'Pending',
      createdAt: new Date().toISOString(),
      notes: req.body.notes || ''
    };
    
    appointments.push(newAppointment);
    await excelHelper.writeExcel(APPOINTMENTS_FILE, appointments);
    
    res.status(201).json({ 
      success: true, 
      message: 'Appointment booked successfully!',
      appointment: newAppointment 
    });
  } catch (error) {
    console.error('Error creating appointment:', error);
    res.status(500).json({ error: 'Failed to create appointment' });
  }
});

// UPDATE appointment
router.put('/:id', async (req, res) => {
  try {
    const appointments = await excelHelper.readExcel(APPOINTMENTS_FILE);
    const index = appointments.findIndex(apt => apt.id === req.params.id);
    
    if (index === -1) {
      return res.status(404).json({ error: 'Appointment not found' });
    }
    
    appointments[index] = {
      ...appointments[index],
      ...req.body,
      updatedAt: new Date().toISOString()
    };
    
    await excelHelper.writeExcel(APPOINTMENTS_FILE, appointments);
    res.json({ 
      success: true, 
      message: 'Appointment updated successfully',
      appointment: appointments[index] 
    });
  } catch (error) {
    console.error('Error updating appointment:', error);
    res.status(500).json({ error: 'Failed to update appointment' });
  }
});

// DELETE appointment
router.delete('/:id', async (req, res) => {
  try {
    const appointments = await excelHelper.readExcel(APPOINTMENTS_FILE);
    const filteredAppointments = appointments.filter(apt => apt.id !== req.params.id);
    
    if (filteredAppointments.length === appointments.length) {
      return res.status(404).json({ error: 'Appointment not found' });
    }
    
    await excelHelper.writeExcel(APPOINTMENTS_FILE, filteredAppointments);
    res.json({ success: true, message: 'Appointment deleted successfully' });
  } catch (error) {
    console.error('Error deleting appointment:', error);
    res.status(500).json({ error: 'Failed to delete appointment' });
  }
});

// EXPORT appointments
router.get('/export/doctor-report', async (req, res) => {
  try {
    const appointments = await excelHelper.readExcel(APPOINTMENTS_FILE);
    const exportPath = path.join(__dirname, '../../data/doctor_report.xlsx');
    await excelHelper.writeExcel(exportPath, appointments);
    
    res.download(exportPath, 'doctor_report.xlsx', (err) => {
      if (err) {
        console.error('Error downloading file:', err);
        res.status(500).json({ error: 'Failed to export file' });
      }
    });
  } catch (error) {
    console.error('Error exporting appointments:', error);
    res.status(500).json({ error: 'Failed to export appointments' });
  }
});

module.exports = router;

