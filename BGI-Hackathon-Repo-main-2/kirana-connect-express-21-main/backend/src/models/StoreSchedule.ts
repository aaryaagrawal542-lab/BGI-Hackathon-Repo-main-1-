import mongoose from 'mongoose';

const storeScheduleSchema = new mongoose.Schema({
  shopId: { type: String, required: true, unique: true },
  
  // Timing
  openTime: { type: String, default: "08:00" }, // 24-hour format HH:mm
  closeTime: { type: String, default: "22:00" }, // 24-hour format HH:mm
  
  // Days off
  weeklyOffDays: [{ type: Number }], // 0 = Sunday, 1 = Monday, etc.
  
  // Temporary overrides
  isEmergencyClosed: { type: Boolean, default: false },
  emergencyCloseReason: { type: String },
  
  // Date specific overrides
  holidays: [{
    date: { type: String }, // YYYY-MM-DD
    reason: { type: String }
  }],
  
  festivalTimings: [{
    date: { type: String }, // YYYY-MM-DD
    openTime: { type: String },
    closeTime: { type: String },
    reason: { type: String }
  }]
}, { timestamps: true });

export default mongoose.models.StoreSchedule || mongoose.model('StoreSchedule', storeScheduleSchema);
