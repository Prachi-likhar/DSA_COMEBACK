import mongoose from 'mongoose';

const dailyTaskSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    type: {
      type: String,
      enum: ['summary', 'intro', 'quiz', 'question', 'lesson', 'revision', 'challenge'],
      required: true,
    },
    title: { type: String, required: true },
    subtitle: { type: String, default: '' },
    topicSlug: { type: String, required: true },
    questionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Question', default: null },
    completed: { type: Boolean, default: false },
    completedAt: { type: Date, default: null },
  },
  { _id: false }
);

const dailySessionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    date: { type: String, required: true },
    minutesChosen: {
      type: Number,
      enum: [0, 15, 30, 60, 120],
      required: true,
    },
    isComeback: { type: Boolean, default: false },
    tasks: { type: [dailyTaskSchema], default: [] },
    completed: { type: Boolean, default: false },
    completedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

dailySessionSchema.index({ userId: 1, date: 1 }, { unique: true });

export const DailySession = mongoose.model('DailySession', dailySessionSchema);
