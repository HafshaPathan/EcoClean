
const mongoose = require('mongoose');

const processingRecordSchema = new mongoose.Schema(
  {
    collection: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Collection',
      required: true
    },

    processedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    wasteType: {
      type: String,
      required: true
    },

    processingMethod: {
      type: String,
      enum: [
        'Recycling',
        'Composting',
        'Reuse',
        'Safe Disposal',
        'Other'
      ],
      required: true
    },

    quantity: {
      type: Number,
      required: true,
      min: 0
    },

    unit: {
      type: String,
      enum: ['kg', 'tonne', 'litre', 'piece'],
      default: 'kg'
    },

    processingNotes: {
      type: String,
      default: ''
    },

    processingDate: {
      type: Date,
      default: Date.now
    },

    status: {
      type: String,
      enum: ['pending', 'in-progress', 'completed'],
      default: 'pending'
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model(
  'ProcessingRecord',
  processingRecordSchema
);
