import { Router, Request, Response } from 'express';
import { register , login} from '../Controller/authController';
import { newContent, content , deleteContent, shareBrain, getSharedBrain} from '../Controller/crudController';
import { authMiddleware } from '../Middleware/authMiddleware';


const router = Router();

// Public routes

router.post('/register', register);
router.post('/login', login);
router.post('/newContent', authMiddleware, newContent);
router.get('/content', authMiddleware, content);
router.delete('/deleteContent/:contentId', authMiddleware, deleteContent);
router.post("/share", authMiddleware, shareBrain);
router.get("/share/:shareLink", getSharedBrain);
console.log("✓ All routes configured");

export default router;