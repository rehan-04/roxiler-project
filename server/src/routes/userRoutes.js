import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import { requireRole } from '../middleware/role.js';
import { listStoresForUser } from '../controllers/storeController.js';
import { upsertRating, listUserRatings } from '../controllers/ratingController.js';
import { validateBody } from '../middleware/validate.js';
import { ratingSchema } from '../schemas/ratingSchemas.js';

const router = Router();

router.use(auth);

router.get('/stores', requireRole('USER', 'ADMIN', 'STORE_OWNER'), listStoresForUser);

router.get('/ratings', requireRole('USER'), listUserRatings);

router.post('/stores/:id/ratings', requireRole('USER'), validateBody(ratingSchema), upsertRating);

export default router;






