const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: { 
    type: String, 
    required: true 
  },
  description:{
    type: String, 
  },
  location: {
    type: String,
  },
  startDate: { 
    type: Date, 
    required: true 
  },
  endDate: {
    type: Date,
  },
  capacity: { 
    type: Number, 
    default: 0 
  },
  createdBy: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User' 
  }
}, { timestamps: true });

module.exports = mongoose.model('Event', eventSchema);
