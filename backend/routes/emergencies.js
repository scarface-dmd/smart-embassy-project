const express = require('express');
const router = express.Router();
const Emergency = require('../models/Emergency');
const { protect, admin } = require('../middleware/auth');

// @desc    Report a new emergency (SOS)
// @route   POST /api/emergencies
// @access  Private
router.post('/', protect, async (req, res) => {
  const { name, phone, location, country, emergencyType, details } = req.body;

  try {
    const emergency = await Emergency.create({
      user: req.user._id,
      name,
      phone,
      location,
      country,
      emergencyType,
      details,
    });

    res.status(201).json(emergency);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Get logged in user's emergency cases
// @route   GET /api/emergencies
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const emergencies = await Emergency.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(emergencies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Get all emergency cases (Admin only)
// @route   GET /api/emergencies/all
// @access  Private/Admin
router.get('/all', protect, admin, async (req, res) => {
  try {
    const emergencies = await Emergency.find({})
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
    res.json(emergencies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Update emergency status (Admin only)
// @route   PUT /api/emergencies/:id
// @access  Private/Admin
router.put('/:id', protect, admin, async (req, res) => {
  const { status } = req.body;

  try {
    const emergency = await Emergency.findById(req.params.id);

    if (emergency) {
      emergency.status = status || emergency.status;
      const updatedEmergency = await emergency.save();
      res.json(updatedEmergency);
    } else {
      res.status(404).json({ message: 'Emergency case not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
