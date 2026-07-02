import { Router } from 'express';
import { getAllLanguages } from '../data/languages.js';

const router = Router();
router.get('/', (req, res) => {
  res.json({ languages: getAllLanguages() });
});

export default router;
