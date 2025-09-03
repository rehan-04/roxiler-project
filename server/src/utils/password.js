import bcrypt from 'bcrypt';
const ROUNDS = 10;

export async function hashPassword(pw) {
  return await bcrypt.hash(pw, ROUNDS);
}

export async function comparePassword(pw, hash) {
  return await bcrypt.compare(pw, hash);
}
