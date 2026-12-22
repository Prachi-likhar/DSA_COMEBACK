import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { Topic } from '../models/Topic.js';
import { Question } from '../models/Question.js';
import { topicsSeed } from './topics.seed.js';
import { questionsSeed } from './questions.seed.js';

dotenv.config();

async function seed() {
  await connectDB();

  for (const t of topicsSeed) {
    await Topic.findOneAndUpdate({ slug: t.slug }, t, { upsert: true, new: true });
  }
  console.log(`Seeded ${topicsSeed.length} topics.`);

  for (const q of questionsSeed) {
    await Question.findOneAndUpdate({ leetcodeSlug: q.leetcodeSlug }, q, {
      upsert: true,
      new: true,
    });
  }
  console.log(`Seeded ${questionsSeed.length} LeetCode questions.`);

  await mongoose.disconnect();
  console.log('Done seeding!');
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
