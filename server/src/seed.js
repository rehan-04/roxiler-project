import 'dotenv/config';
import { prisma } from './prisma.js';
import { hashPassword } from './utils/password.js';

async function main() {
  const adminEmail = 'admin@roxiler.test';
  const adminPass = 'Admin@1234';
  const ownerEmail = 'owner@roxiler.test';
  const userEmail = 'user@roxiler.test';

  // Upsert Admin
  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      name: 'System Administrator Default User',
      email: adminEmail,
      address: 'HQ, 123 Admin Street, Metropolis, Country',
      role: 'ADMIN',
      passwordHash: await hashPassword(adminPass)
    }
  });

  // Upsert Store Owner
  const owner = await prisma.user.upsert({
    where: { email: ownerEmail },
    update: {},
    create: {
      name: 'Default Store Owner Account',
      email: ownerEmail,
      address: '42 Market Lane, Commerce City',
      role: 'STORE_OWNER',
      passwordHash: await hashPassword('Owner@1234')
    }
  });

  // Upsert a Store and link to owner
  const store = await prisma.store.upsert({
    where: { ownerId: owner.id },
    update: {},
    create: {
      name: 'Gadget Galaxy',
      email: 'gadget-galaxy@example.com',
      address: '1 Tech Park, Silicon Town',
      ownerId: owner.id
    }
  });

  // Upsert Normal User
  const normal = await prisma.user.upsert({
    where: { email: userEmail },
    update: {},
    create: {
      name: 'Normal Application User AAAA',
      email: userEmail,
      address: '77 User Avenue, Suburbia',
      role: 'USER',
      passwordHash: await hashPassword('User@1234')
    }
  });

  console.log('Seeded users:');
  console.table([{ role: 'ADMIN', email: adminEmail, password: adminPass },
                 { role: 'STORE_OWNER', email: ownerEmail, password: 'Owner@1234' },
                 { role: 'USER', email: userEmail, password: 'User@1234' }]);
  console.log('Seeded store:', store);
}

main().then(()=>process.exit(0)).catch(e=>{console.error(e);process.exit(1)});
