import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 60,
    },
    handle: {
      type: String,
      trim: true,
      lowercase: true,
      index: true,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      sparse: true,
      unique: true,
    },
    stage: {
      type: String,
      enum: ['unplaced', 'Beginner', 'Explorer', 'Builder', 'Challenger'],
      default: 'unplaced',
    },
    placementScore: {
      type: Number,
      default: null,
    },
    streak: {
      current: { type: Number, default: 0 },
      longest: { type: Number, default: 0 },
      lastActiveDate: { type: String, default: null },
      freezesAvailable: { type: Number, default: 2 },
      freezesUsedDates: { type: [String], default: [] },
    },
    preferences: {
      theme: {
        type: String,
        enum: ['light', 'dark', 'system'],
        default: 'system',
      },
      timezone: {
        type: String,
        default: 'Asia/Kolkata',
      },
      reminderTime: {
        type: String,
        default: '10:00',
      },
      reminderEnabled: {
        type: Boolean,
        default: true,
      },
    },
  },
  { timestamps: true }
);

export const User = mongoose.model('User', userSchema);
