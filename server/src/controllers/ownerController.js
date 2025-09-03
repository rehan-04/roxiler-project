import { prisma } from '../prisma.js';

export const ownerDashboard = async (req, res, next) => {
  try {
    const ownerId = req.user.id;
    const store = await prisma.store.findUnique({
      where: { ownerId },
      include: { ratings: { include: { user: true } } }
    });

    if (!store) return res.status(404).json({ error: 'No store assigned to owner' });

    const avgRating = store.ratings.length
      ? (store.ratings.reduce((a, b) => a + b.value, 0) / store.ratings.length).toFixed(2)
      : null;

    const raters = store.ratings.map(r => ({
      id: r.user.id,
      name: r.user.name,
      email: r.user.email,
      value: r.value
    }));

    res.json({
      store: { id: store.id, name: store.name, email: store.email, address: store.address },
      averageRating: avgRating,
      raters
    });
  } catch (e) {
    next(e);
  }
};

// New store creation by owner
export const createStore = async (req, res, next) => {
  try {
    const ownerId = req.user.id;
    const { name, address, email } = req.body;

    if (!email) return res.status(400).json({ error: 'Email is required' });

    const store = await prisma.store.create({
      data: {
        name,
        address,
        email,
        ownerId
      }
    });

    res.status(201).json(store);
  } catch (e) {
    next(e);
  }
};

