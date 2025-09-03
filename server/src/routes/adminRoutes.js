import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import { requireRole } from '../middleware/role.js';
import { validateBody, validateQuery } from '../middleware/validate.js';
import { createUserSchema } from '../schemas/userSchemas.js';
import { createStoreSchema, listQuerySchema } from '../schemas/storeSchemas.js';
import { dashboardStats, createUser, createStore, listStores, listUsers, getUserDetails } from '../controllers/adminController.js';

const router = Router();
router.use(auth, requireRole('ADMIN'));

router.get('/dashboard', dashboardStats);
router.post('/users', validateBody(createUserSchema), createUser);
router.get('/users', validateQuery(listQuerySchema), listUsers);
router.get('/users/:id', getUserDetails);
router.post('/stores', validateBody(createStoreSchema), createStore);
router.get('/stores', validateQuery(listQuerySchema), listStores);

export default router;
