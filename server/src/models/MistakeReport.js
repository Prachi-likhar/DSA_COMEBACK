import mongoose from 'mongoose';

const mistakeReportSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    targetType: {
      type: String,
      enum: ['lesson', 'card', 'quiz'],
      required: true,
    },
    topicSlug: { type: String, required: true },
    message: { type: String, required: true, trim: true, maxlength: 1000 },
    status: {
      type: String,
      enum: ['open', 'resolved'],
      default: 'open',
    },
  },
  { timestamps: true }
);

export const MistakeReport = mongoose.model('MistakeReport', mistakeReportSchema);
