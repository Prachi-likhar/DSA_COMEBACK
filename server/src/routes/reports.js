import express from 'express';
import { MistakeReport } from '../models/MistakeReport.js';
import { requireUser } from '../middleware/auth.js';

const router = express.Router();

router.post('/', requireUser, async (req, res, next) => {
  try {
    const { targetType, topicSlug, message } = req.body;
    if (!['lesson', 'card', 'quiz'].includes(targetType)) {
      return res.status(400).json({ error: 'Invalid report target.' });
    }
    const cleanMsg = String(message || '').trim();
    if (cleanMsg.length < 5) {
      return res.status(400).json({ error: 'Please describe the mistake briefly.' });
    }

    const report = await MistakeReport.create({
      userId: req.user._id,
      targetType,
      topicSlug: String(topicSlug || 'general'),
      message: cleanMsg,
    });

    res.status(201).json({
      id: report._id,
      message: 'Thanks for spotting that! We saved your report.',
    });
  } catch (err) {
    next(err);
  }
});

export default router;
