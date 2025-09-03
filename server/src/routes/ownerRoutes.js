import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import { requireRole } from '../middleware/role.js';
import { ownerDashboard, createStore } from '../controllers/ownerController.js';

const router = Router();
router.use(auth, requireRole('STORE_OWNER'));

router.get('/dashboard', ownerDashboard);
router.post('/stores', createStore);

export default router;


