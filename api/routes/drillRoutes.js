import express from 'express';
import { getDrills, getDrillById, GenerateDrill } from '../controllers/drillController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.get('/', getDrills);
router.get('/:id', getDrillById);
router.post('/generate', GenerateDrill);

export default router;
