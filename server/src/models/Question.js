import mongoose from 'mongoose';

const questionSchema = new mongoose.Schema(
  {
    topicSlug: { type: String, required: true, index: true },
    title: { type: String, required: true },
    leetcodeSlug: { type: String, required: true, unique: true },
    leetcodeUrl: { type: String, required: true },
    difficulty: {
      type: String,
      enum: ['Easy', 'Medium', 'Hard'],
      required: true,
    },
    difficultyRank: { type: Number, required: true }, // 1=Easy, 2=Medium, 3=Hard
    acceptanceRate: { type: Number, required: true },
    isVeryEasy: { type: Boolean, default: false },
    isChallenge: { type: Boolean, default: false },
    hint: { type: String, default: '' },
    googleReported: {
      sourceUrl: { type: String, default: '', trim: true },
      year: { type: Number, default: null },
    },
  },
  { timestamps: true }
);

export const Question = mongoose.model('Question', questionSchema);
