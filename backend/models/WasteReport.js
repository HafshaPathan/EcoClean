
const mongoose = require('mongoose');

const wasteReportSchema = new mongoose.Schema(
  {
    citizen: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    wasteType: {
      type: String,
      enum: [
        'Plastic',
        'Electronic Waste',
        'Paper',
        'Metal',
        'Glass',
        'Organic Waste',
        'Other'
      ],
      required: true
    },

    description: {
      type: String,
      required: true,
      trim: true
    },

    location: {
      address: {
        type: String,
        required: true
      },

      city: {
        type: String,
        required: true
      },

      pincode: {
        type: String,
        required: true
      },

      latitude: {
        type: Number,
        default: null
      },

      longitude: {
        type: Number,
        default: null
      }
    },

    images: [{
      type: String
    }],

    priority: {
      type: String,
      enum: ['low', 'medium', 'high'],
      default: 'medium'
    },

    status: {
      type: String,
      enum: [
        'pending',
        'assigned',
        'in-progress',
        'completed',
        'rejected'
      ],
      default: 'pending'
    },

    assignedCollector: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null
    },

    completedAt: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('WasteReport', wasteReportSchema);
