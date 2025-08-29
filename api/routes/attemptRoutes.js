import express from 'express';
import { submitAttempt,getUserAttempts } from '../controllers/attemptController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/', protect, submitAttempt);
router.get('/', protect, getUserAttempts);

export default router;
