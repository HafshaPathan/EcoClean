
const mongoose = require('mongoose');

const collectorApplicationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    identityType: {
      type: String,
      enum: ['Driving Licence', 'Voter ID', 'Passport'],
      required: true
    },

    identityNumber: {
      type: String,
      required: true,
      select: false
    },

    identityDocument: {
      type: String,
      required: true
    },

    profilePhoto: {
      type: String,
      required: true
    },

    serviceArea: {
      type: String,
      required: true
    },

    experience: {
      type: String,
      default: ''
    },

    previousOrganization: {
      type: String,
      default: ''
    },

    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending'
    },

    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null
    },

    reviewedAt: {
      type: Date,
      default: null
    },

    rejectionReason: {
      type: String,
      default: ''
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model(
  'CollectorApplication',
  collectorApplicationSchema
);
