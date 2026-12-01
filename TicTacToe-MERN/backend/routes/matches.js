import express from 'express';
import Match from '../models/Match.js';
const router = express.Router();
router.get('/', async (_req, res) => {
  try { res.json(await Match.find().sort({ createdAt: -1 }).limit(20)); }
  catch { res.status(500).json({ message: 'Could not fetch match history.' }); }
});
router.post('/', async (req, res) => {
  try {
    const { mode, result, moves, board } = req.body;
    if (!['local', 'ai'].includes(mode) || !['X', 'O', 'draw'].includes(result)) return res.status(400).json({ message: 'Invalid match data.' });
    const match = await Match.create({ mode, result, moves, board });
    res.status(201).json(match);
  } catch { res.status(500).json({ message: 'Could not save match.' }); }
});
router.delete('/', async (_req, res) => {
  try { await Match.deleteMany({}); res.json({ message: 'History cleared.' }); }
  catch { res.status(500).json({ message: 'Could not clear history.' }); }
});
export default router;
