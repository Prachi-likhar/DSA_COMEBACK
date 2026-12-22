import mongoose from 'mongoose';

const quizAttemptSchema = new mongoose.Schema(
  {
    score: { type: Number, required: true },
    total: { type: Number, required: true },
    answeredAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const userTopicProgressSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    topicSlug: { type: String, required: true },
    lessonRead: { type: Boolean, default: false },
    lessonReadAt: { type: Date, default: null },
    bestQuizScore: { type: Number, default: 0 },
    quizAttempts: { type: [quizAttemptSchema], default: [] },
    solvedCount: { type: Number, default: 0 },
    solvedWithoutHintsCount: { type: Number, default: 0 },
    firstActivityAt: { type: Date, default: null },
    lastRevisionAt: { type: Date, default: null },
    revisionSolvedAfter3Days: { type: Boolean, default: false },
    whatILearned: { type: String, default: '' },
    covered: { type: Boolean, default: false },
    coveredAt: { type: Date, default: null },
  },
  { timestamps: true }
);

userTopicProgressSchema.index({ userId: 1, topicSlug: 1 }, { unique: true });

export const UserTopicProgress = mongoose.model('UserTopicProgress', userTopicProgressSchema);
