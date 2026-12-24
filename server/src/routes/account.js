import express from 'express';
import { User } from '../models/User.js';
import { signUserToken, requireUser } from '../middleware/auth.js';
import { computeStreakState } from '../services/streakService.js';

const router = express.Router();

const PLACEMENT_QUESTIONS = [
  {
    id: 'p1',
    prompt: 'How comfortable are you with loops (`for`/`while`) and functions in C++ (or another language)?',
    options: [
      'Still learning the basics',
      'I can write simple loops & functions',
      'Very comfortable, I write clean helpers easily',
    ],
    points: [0, 1, 2],
  },
  {
    id: 'p2',
    prompt: 'What is the time complexity of a nested loop where both run from `0` to `n`?',
    options: ['O(n)', 'O(log n)', 'O(n²)', 'Not sure yet'],
    correctIndex: 2,
    points: [0, 0, 2, 0],
  },
  {
    id: 'p3',
    prompt: 'What must be true about an array before you run standard Binary Search?',
    options: ['It must be sorted', 'It must have only positive numbers', 'Size must be even', 'Not sure yet'],
    correctIndex: 0,
    points: [2, 0, 0, 0],
  },
  {
    id: 'p4',
    prompt: 'Which data structure gives average O(1) lookup for "have I seen this number before?"',
    options: ['Array', 'Hash Set / Map', 'Linked List', 'Not sure yet'],
    correctIndex: 1,
    points: [0, 2, 0, 0],
  },
  {
    id: 'p5',
    prompt: 'Have you solved problems using Sliding Window, Stacks, or Linked Lists?',
    options: ['Not yet', 'Tried a few', 'Solved plenty comfortably'],
    points: [0, 1, 2],
  },
  {
    id: 'p6',
    prompt: 'How do you feel about Graphs or Dynamic Programming?',
    options: ['Never tried them', 'Know the concept slightly', 'Comfortable solving Mediums'],
    points: [0, 1, 2],
  },
];

function serializeUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email || '',
    stage: user.stage,
    placementScore: user.placementScore,
    preferences: user.preferences,
    createdAt: user.createdAt,
  };
}

router.get('/placement-quiz', (_req, res) => {
  res.json({
    questions: PLACEMENT_QUESTIONS.map(({ id, prompt, options }) => ({
      id,
      prompt,
      options,
    })),
  });
});

// Simple 1-step personal account creation (or restore by optional email)
router.post('/start', async (req, res, next) => {
  try {
    const rawName = String(req.body.name || '').trim();
    const rawEmail = req.body.email ? String(req.body.email).trim().toLowerCase() : undefined;
    const timezone = req.body.timezone || 'Asia/Kolkata';

    if (!rawName || rawName.length < 2) {
      return res.status(400).json({ error: 'Please enter your name (at least 2 letters).' });
    }

    let user = null;
    if (rawEmail) {
      user = await User.findOne({ email: rawEmail });
    }

    if (user) {
      if (rawName) user.name = rawName;
      user.preferences.timezone = timezone;
      await user.save();
    } else {
      user = await User.create({
        name: rawName,
        handle: rawName.toLowerCase().replace(/[^a-z0-9]/g, ''),
        ...(rawEmail ? { email: rawEmail } : {}),
        stage: 'unplaced',
        preferences: { theme: 'system', timezone, reminderTime: '10:00', reminderEnabled: true },
      });
    }

    const token = signUserToken(user._id);
    const streak = computeStreakState(user);

    res.status(201).json({
      token,
      user: serializeUser(user),
      streak,
    });
  } catch (err) {
    next(err);
  }
});

router.get('/me', requireUser, async (req, res) => {
  const streak = computeStreakState(req.user);
  res.json({
    user: serializeUser(req.user),
    streak,
  });
});

router.patch('/profile', requireUser, async (req, res, next) => {
  try {
    const { name, email, theme, timezone, reminderTime, reminderEnabled } = req.body;
    if (name !== undefined) {
      const cleaned = String(name).trim();
      if (cleaned.length < 2) {
        return res.status(400).json({ error: 'Name must be at least 2 letters.' });
      }
      req.user.name = cleaned;
      req.user.handle = cleaned.toLowerCase().replace(/[^a-z0-9]/g, '');
    }
    if (email !== undefined) {
      const cleaned = String(email).trim().toLowerCase();
      if (cleaned) {
        req.user.email = cleaned;
      } else {
        req.user.email = undefined;
      }
    }
    if (theme && ['light', 'dark', 'system'].includes(theme)) {
      req.user.preferences.theme = theme;
    }
    if (timezone) {
      req.user.preferences.timezone = String(timezone);
    }
    if (reminderTime && /^\d{2}:\d{2}$/.test(String(reminderTime))) {
      req.user.preferences.reminderTime = String(reminderTime);
    }
    if (typeof reminderEnabled === 'boolean') {
      req.user.preferences.reminderEnabled = reminderEnabled;
    }
    await req.user.save();
    res.json({
      user: serializeUser(req.user),
      streak: computeStreakState(req.user),
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ error: 'That email is already linked to another profile.' });
    }
    next(err);
  }
});

router.post('/placement', requireUser, async (req, res, next) => {
  try {
    const answers = req.body.answers || {};
    let score = 0;

    for (const q of PLACEMENT_QUESTIONS) {
      const picked = Number(answers[q.id]);
      if (Number.isInteger(picked) && picked >= 0 && picked < q.points.length) {
        score += q.points[picked];
      }
    }

    let stage = 'Beginner';
    if (score >= 10) stage = 'Challenger';
    else if (score >= 7) stage = 'Builder';
    else if (score >= 4) stage = 'Explorer';

    req.user.stage = stage;
    req.user.placementScore = score;
    await req.user.save();

    res.json({
      user: serializeUser(req.user),
      score,
      maxScore: 12,
      stage,
    });
  } catch (err) {
    next(err);
  }
});

export default router;
