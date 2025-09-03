import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import { requireRole } from '../middleware/role.js';
import { validateBody } from '../middleware/validate.js';
import { listStoresForUser } from '../controllers/storeController.js';
import { upsertRating } from '../controllers/ratingController.js';
import { ratingSchema } from '../schemas/ratingSchemas.js';

const router = Router();
router.use(auth);


router.get('/', requireRole('USER','ADMIN','STORE_OWNER'), listStoresForUser);


router.post('/:id/ratings', requireRole('USER'), validateBody(ratingSchema), upsertRating);

export default router;
