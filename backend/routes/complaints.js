const express = require('express');
const router = express.Router();
const Complaint = require('../models/Complaint');
const { protect, admin } = require('../middleware/auth');

// @desc    Create a new labor complaint
// @route   POST /api/complaints
// @access  Private
router.post('/', protect, async (req, res) => {
  const { name, passportNumber, companyName, country, category, description } = req.body;

  try {
    const complaint = await Complaint.create({
      user: req.user._id,
      name,
      passportNumber,
      companyName,
      country,
      category,
      description,
    });

    res.status(201).json(complaint);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Get logged in user's complaints
// @route   GET /api/complaints
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const complaints = await Complaint.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(complaints);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Get all complaints (Admin only)
// @route   GET /api/complaints/all
// @access  Private/Admin
router.get('/all', protect, admin, async (req, res) => {
  try {
    const complaints = await Complaint.find({})
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
    res.json(complaints);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Update complaint status/notes (Admin only)
// @route   PUT /api/complaints/:id
// @access  Private/Admin
router.put('/:id', protect, admin, async (req, res) => {
  const { status, adminNotes } = req.body;

  try {
    const complaint = await Complaint.findById(req.params.id);

    if (complaint) {
      complaint.status = status || complaint.status;
      complaint.adminNotes = adminNotes !== undefined ? adminNotes : complaint.adminNotes;

      const updatedComplaint = await complaint.save();
      res.json(updatedComplaint);
    } else {
      res.status(404).json({ message: 'Complaint not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
