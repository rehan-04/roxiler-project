import { prisma } from '../prisma.js';

export const upsertRating = async (req, res, next) => {
  try {
    const storeId = Number(req.params.id);
    const userId = req.user.id;
    const { value, comment } = req.body;

    const rating = await prisma.rating.upsert({
      where: { userId_storeId: { userId, storeId } },
      create: { userId, storeId, value, comment: comment || '' }
    });

    res.status(201).json(rating);
  } catch (e) {
    next(e);
  }
};

export const listUserRatings = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const ratings = await prisma.rating.findMany({
      where: { userId },
      include: { store: true }
    });
    res.json({ items: ratings });
  } catch (e) {
    next(e);
  }
};






