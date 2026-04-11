const mongoose = require('mongoose');

const groupSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: true
  },
  members: [{
    type: String,
    required: true
  }],
  expenses: [{
    id: mongoose.Schema.Types.ObjectId,
    title: String,
    amount: Number,
    paidBy: String,
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Group', groupSchema);
