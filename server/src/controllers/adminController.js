import { prisma } from '../prisma.js';
import { hashPassword } from '../utils/password.js';

export const dashboardStats = async (req, res, next) => {
  try {
    const [users, stores, ratings] = await Promise.all([
      prisma.user.count(),
      prisma.store.count(),
      prisma.rating.count()
    ]);
    res.json({ totalUsers: users, totalStores: stores, totalRatings: ratings });
  } catch (e) { next(e); }
};

export const createUser = async (req, res, next) => {
  try {
    const { name, email, address, password, role } = req.body;
    const exists = await prisma.user.findUnique({ where: { email } });
    if (exists) return res.status(409).json({ error: 'Email already in use' });
    const passwordHash = await hashPassword(password);
    const user = await prisma.user.create({ data: { name, email, address, passwordHash, role } });
    res.status(201).json({ id: user.id, name: user.name, email: user.email, role: user.role });
  } catch (e) { next(e); }
};

export const createStore = async (req, res, next) => {
  try {
    const { name, email, address, ownerId } = req.body;
    const store = await prisma.store.create({ data: { name, email, address, ownerId: ownerId ?? null } });
    res.status(201).json(store);
  } catch (e) { next(e); }
};

function applyCommonQuery(q) {
  const { search, name, email, address, role, sortBy, sortOrder, page = 1, limit = 20 } = q;
  const where = {};
  if (search) {
    where.OR = [
      { name: { contains: search, mode: 'insensitive' } },
      { email: { contains: search, mode: 'insensitive' } },
      { address: { contains: search, mode: 'insensitive' } }
    ];
  }
  if (name) where.name = { contains: name, mode: 'insensitive' };
  if (email) where.email = { contains: email, mode: 'insensitive' };
  if (address) where.address = { contains: address, mode: 'insensitive' };
  const orderBy = sortBy ? { [sortBy]: sortOrder === 'desc' ? 'desc' : 'asc' } : { createdAt: 'desc' };
  const skip = (Number(page) - 1) * Number(limit);
  const take = Number(limit);
  return { where, orderBy, skip, take };
}

export const listStores = async (req, res, next) => {
  try {
    const { where, orderBy, skip, take } = applyCommonQuery(req.query);
    const [data, total] = await Promise.all([
      prisma.store.findMany({ where, orderBy, skip, take, include: { ratings: { select: { value: true } } } }),
      prisma.store.count({ where })
    ]);
    const withAvg = data.map(s => ({
      id: s.id, name: s.name, email: s.email, address: s.address,
      rating: s.ratings.length ? (s.ratings.reduce((a,b)=>a+b.value,0)/s.ratings.length).toFixed(2) : null
    }));
    res.json({ total, items: withAvg });
  } catch (e) { next(e); }
};

export const listUsers = async (req, res, next) => {
  try {
    const { where, orderBy, skip, take } = applyCommonQuery(req.query);
    if (req.query.role) where.role = req.query.role;
    const [data, total] = await Promise.all([
      prisma.user.findMany({ where, orderBy, skip, take, include: { store: { include: { ratings: true } } } }),
      prisma.user.count({ where })
    ]);
    const items = data.map(u => ({
      id: u.id, name: u.name, email: u.email, address: u.address, role: u.role,
      storeRating: u.role === 'STORE_OWNER' && u.store ?
        (u.store.ratings.length ? (u.store.ratings.reduce((a,b)=>a+b.value,0)/u.store.ratings.length).toFixed(2) : null)
        : undefined
    }));
    res.json({ total, items });
  } catch (e) { next(e); }
};

export const getUserDetails = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const u = await prisma.user.findUnique({
      where: { id },
      include: { store: { include: { ratings: true } } }
    });
    if (!u) return res.status(404).json({ error: 'Not found' });
    const details = {
      id: u.id, name: u.name, email: u.email, address: u.address, role: u.role
    };
    if (u.role === 'STORE_OWNER' && u.store) {
      details.storeRating = u.store.ratings.length ?
        (u.store.ratings.reduce((a,b)=>a+b.value,0)/u.store.ratings.length).toFixed(2) : null;
    }
    res.json(details);
  } catch (e) { next(e); }
};
