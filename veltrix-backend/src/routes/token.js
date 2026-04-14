import express from 'express';
const router = express.Router();

router.get('/balance/:userId', (req, res) => {
  // Mock balance
  res.json({ tokens: 100 });
});

// Mock Stripe webhook equivalent
router.post('/purchase', (req, res) => {
  const { planId } = req.body;
  const addedTokens = planId === 'starter' ? 100 : planId === 'creator' ? 500 : 2000;
  res.json({ success: true, addedTokens });
});

export default router;
