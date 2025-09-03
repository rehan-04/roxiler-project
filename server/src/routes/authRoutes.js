import { Router } from 'express';
import { signup, login, changePassword } from '../controllers/authController.js';
import { auth } from '../middleware/auth.js';
import { validateBody } from '../middleware/validate.js';
import { signupSchema, loginSchema, changePasswordSchema } from '../schemas/authSchemas.js';

const router = Router();
router.post('/signup', validateBody(signupSchema), signup); // Normal user signup
router.post('/login', validateBody(loginSchema), login);
router.post('/change-password', auth, validateBody(changePasswordSchema), changePassword);
export default router;
