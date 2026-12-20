
const mongoose = require('mongoose');

const organizationApplicationSchema = new mongoose.Schema(
  {
    organizationName: {
      type: String,
      required: true,
      trim: true
    },

    organizationType: {
      type: String,
      required: true
    },

    registrationNumber: {
      type: String,
      required: true,
      trim: true
    },

    organizationEmail: {
      type: String,
      required: true,
      lowercase: true,
      trim: true
    },

    organizationPhone: {
      type: String,
      required: true
    },

    website: {
      type: String,
      default: ''
    },

    representativeName: {
      type: String,
      required: true
    },

    representativeDesignation: {
      type: String,
      required: true
    },

    representativeEmail: {
      type: String,
      required: true,
      lowercase: true
    },

    representativePhone: {
      type: String,
      required: true
    },

    address: {
      type: String,
      required: true
    },

    city: {
      type: String,
      required: true
    },

    state: {
      type: String,
      required: true
    },

    pincode: {
      type: String,
      required: true
    },

    serviceArea: {
      type: String,
      required: true
    },

    employeeCount: {
      type: Number,
      default: 0,
      min: 0
    },

    vehicleCount: {
      type: Number,
      default: 0,
      min: 0
    },

    registrationDocument: {
      type: String,
      required: true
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
  'OrganizationApplication',
  organizationApplicationSchema
);
