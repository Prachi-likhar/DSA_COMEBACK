import mongoose from 'mongoose';

const attemptSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    questionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Question', required: true },
    topicSlug: { type: String, required: true, index: true },
    feeling: {
      type: String,
      enum: ['Easy', 'Okay', 'Struggled'],
      required: true,
    },
    usedHints: { type: Boolean, default: false },
    isRevision: { type: Boolean, default: false },
    solvedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export const UserQuestionAttempt = mongoose.model('UserQuestionAttempt', attemptSchema);
