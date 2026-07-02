import { Router } from 'express';
import { listFavorites, createFavorite, deleteFavorite } from '../controllers/favoritesController.js';

const router = Router();
router.get('/', listFavorites);
router.post('/', createFavorite);
router.delete('/:id', deleteFavorite);

export default router;
