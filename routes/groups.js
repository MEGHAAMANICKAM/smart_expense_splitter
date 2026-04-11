const express = require('express');
const authMiddleware = require('../middleware/auth');
const Group = require('../models/Group');

const router = express.Router();

// Create group
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { name, members } = req.body;

    if (!name || !members || members.length === 0) {
      return res.status(400).json({ message: 'Group name and members are required' });
    }

    const group = new Group({
      userId: req.userId,
      name,
      members,
      expenses: []
    });

    await group.save();
    res.status(201).json({ message: 'Group created', group });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all groups for user
router.get('/', authMiddleware, async (req, res) => {
  try {
    const groups = await Group.find({ userId: req.userId });
    res.json(groups);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get single group
router.get('/:groupId', authMiddleware, async (req, res) => {
  try {
    const group = await Group.findOne({ _id: req.params.groupId, userId: req.userId });
    if (!group) {
      return res.status(404).json({ message: 'Group not found' });
    }
    res.json(group);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add expense to group
router.post('/:groupId/expense', authMiddleware, async (req, res) => {
  try {
    const { title, amount, paidBy } = req.body;

    if (!title || !amount || !paidBy) {
      return res.status(400).json({ message: 'Title, amount, and paidBy are required' });
    }

    const group = await Group.findOne({ _id: req.params.groupId, userId: req.userId });
    if (!group) {
      return res.status(404).json({ message: 'Group not found' });
    }

    group.expenses.push({
      title,
      amount: parseFloat(amount),
      paidBy
    });

    await group.save();
    res.status(201).json({ message: 'Expense added', group });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete group
router.delete('/:groupId', authMiddleware, async (req, res) => {
  try {
    const group = await Group.findOneAndDelete({ _id: req.params.groupId, userId: req.userId });
    if (!group) {
      return res.status(404).json({ message: 'Group not found' });
    }
    res.json({ message: 'Group deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
