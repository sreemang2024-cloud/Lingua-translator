import { Router } from 'express';
import { listHistory, clearHistory, deleteHistoryItem } from '../controllers/historyController.js';

const router = Router();
router.get('/', listHistory);
router.delete('/', clearHistory);
router.delete('/:id', deleteHistoryItem);

export default router;
