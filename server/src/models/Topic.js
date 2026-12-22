import mongoose from 'mongoose';

const lessonSectionSchema = new mongoose.Schema(
  {
    heading: { type: String, required: true },
    body: { type: String, required: true },
    codeCpp: { type: String, default: '' },
  },
  { _id: false }
);

const quizItemSchema = new mongoose.Schema(
  {
    questionId: { type: String, required: true },
    prompt: { type: String, required: true },
    options: { type: [String], required: true },
    correctIndex: { type: Number, required: true },
    explanation: { type: String, required: true },
  },
  { _id: false }
);

const topicSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    order: { type: Number, required: true, unique: true },
    stage: {
      type: String,
      enum: ['Beginner', 'Explorer', 'Builder', 'Challenger'],
      required: true,
    },
    status: {
      type: String,
      enum: ['available', 'coming_soon'],
      default: 'coming_soon',
    },
    prerequisites: { type: [String], default: [] },
    shortTagline: { type: String, default: '' },
    lesson: {
      title: { type: String, default: '' },
      estimatedMinutes: { type: Number, default: 10 },
      introSummary: { type: String, default: '' },
      sections: { type: [lessonSectionSchema], default: [] },
    },
    quiz: { type: [quizItemSchema], default: [] },
    revisionCard: {
      keyIdea: { type: String, default: '' },
      patternToSpot: { type: String, default: '' },
      cppExample: { type: String, default: '' },
      commonMistakes: { type: [String], default: [] },
      whyLearning: { type: String, default: '' },
      defaultTakeaway: { type: String, default: '' },
    },
    googleReported: {
      sourceUrl: { type: String, default: '', trim: true },
      year: { type: Number, default: null },
    },
  },
  { timestamps: true }
);

export const Topic = mongoose.model('Topic', topicSchema);
