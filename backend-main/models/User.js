const mongoose = require('mongoose');
const mongooseEncryptionPlugin = require('../security/encryption/mongooseEncryptionPlugin');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },

  // --- NEW: Premium Health Profile Fields ---
  bloodGroup: { type: String, default: "" },
  phone: { type: String, default: "" },
  emergencyContact: { type: String, default: "" },
  allergies: { type: String, default: "None" },
  address: { type: String, default: "" },

  // New fields for comprehensive health profile
  dateOfBirth: { type: String, default: "" },
  medicalConditions: { type: String, default: "" },
  insuranceProvider: { type: String, default: "" },
  insuranceId: { type: String, default: "" },
  primaryPhysician: { type: String, default: "" },
  lastCheckup: { type: String, default: "" }

}, { timestamps: true });

// Apply Secure Envelope Encryption to sensitive fields
userSchema.plugin(mongooseEncryptionPlugin, {
  fields: [
    'name', 'password', 'bloodGroup', 'phone', 'emergencyContact', 'allergies', 'address',
    'dateOfBirth', 'medicalConditions', 'insuranceProvider', 'insuranceId', 'primaryPhysician', 'lastCheckup'
  ]
});

module.exports = mongoose.model('User', userSchema);