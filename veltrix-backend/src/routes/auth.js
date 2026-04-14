import express from 'express';
const router = express.Router();

router.post('/login', (req, res) => {
  res.json({ token: 'mock-jwt-token-123', user: { id: 1, email: req.body.email } });
});

router.post('/register', (req, res) => {
  res.json({ token: 'mock-jwt-token-123', user: { id: 1, email: req.body.email }, defaultTokens: 100 });
});

export default router;
