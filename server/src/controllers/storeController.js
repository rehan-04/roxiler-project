import { prisma } from '../prisma.js';

export const listStoresForUser = async (req, res, next) => {
  try {
    const stores = await prisma.store.findMany({
      include: {
        ratings: true, 
      },
    });

    const items = stores.map((s) => ({
      id: s.id,
      name: s.name,
      address: s.address,
      description: s.description || '',
      overallRating: s.ratings.length
        ? (s.ratings.reduce((a, b) => a + b.value, 0) / s.ratings.length).toFixed(2)
        : null,
    }));

    res.json({ items });
  } catch (err) {
    next(err);
  }
};



