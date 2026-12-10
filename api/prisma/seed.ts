import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import * as bcrypt from 'bcrypt';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Seeding database...');

  const hashedPassword = await bcrypt.hash('password123', 10);

  // 1. Create Communities
  const kibera = await prisma.community.upsert({
    where: { name_county: { name: 'Kibera', county: 'Nairobi' } },
    update: {},
    create: { name: 'Kibera', county: 'Nairobi', subCounty: 'Langata', description: 'High-density informal settlement.' },
  });

  const mathare = await prisma.community.upsert({
    where: { name_county: { name: 'Mathare', county: 'Nairobi' } },
    update: {},
    create: { name: 'Mathare', county: 'Nairobi', subCounty: 'Starehe', description: 'Historic informal settlement.' },
  });

  // 2. Create Users (All roles)
  const coordinator = await prisma.user.upsert({
    where: { email: 'coordinator@majitrack.com' },
    update: {},
    create: { email: 'coordinator@majitrack.com', fullName: 'Grace Wanjiku', passwordHash: hashedPassword, role: 'COUNTY_COORDINATOR', communityId: kibera.id },
  });

  const operator = await prisma.user.upsert({
    where: { email: 'operator@majitrack.com' },
    update: {},
    create: { email: 'operator@majitrack.com', fullName: 'David Ochieng', passwordHash: hashedPassword, role: 'WATER_OPERATOR', communityId: kibera.id },
  });

  const technician = await prisma.user.upsert({
    where: { email: 'technician@majitrack.com' },
    update: {},
    create: { email: 'technician@majitrack.com', fullName: 'John Kamau', passwordHash: hashedPassword, role: 'TECHNICIAN', communityId: kibera.id },
  });

  const resident = await prisma.user.upsert({
    where: { email: 'resident@majitrack.com' },
    update: {},
    create: { email: 'resident@majitrack.com', fullName: 'Mary Atieno', passwordHash: hashedPassword, role: 'RESIDENT', communityId: kibera.id },
  });

  // 3. Create Water Points
  const wp1 = await prisma.waterPoint.create({
    data: { name: 'Kibera Borehole A', type: 'BOREHOLE', status: 'OPERATIONAL', communityId: kibera.id, managerId: operator.id, locationDescription: 'Near Olympic Primary School' },
  });
  
  const wp2 = await prisma.waterPoint.create({
    data: { name: 'Kibera Water Kiosk 1', type: 'WATER_KIOSK', status: 'NON_OPERATIONAL', communityId: kibera.id, managerId: operator.id, locationDescription: 'Toi Market area' },
  });

  const wp3 = await prisma.waterPoint.create({
    data: { name: 'Mathare Community Tap', type: 'COMMUNITY_TAP', status: 'OPERATIONAL', communityId: mathare.id, managerId: operator.id },
  });

  // 4. Create a Breakdown Report
  const report = await prisma.breakdownReport.create({
    data: {
      title: 'Pump failure at Kiosk 1',
      description: 'The main pump handle is broken and water cannot be drawn.',
      category: 'PUMP_FAILURE',
      severity: 'HIGH',
      status: 'OPEN',
      waterPointId: wp2.id,
      reportedById: resident.id,
    },
  });

  // 5. Create a Maintenance Assignment
  await prisma.maintenanceAssignment.create({
    data: {
      reportId: report.id,
      technicianId: technician.id,
      assignedById: operator.id,
      status: 'ASSIGNED',
    },
  });

  console.log('Seed data created successfully!');
  console.log('Accounts created (password: password123):');
  console.log('- coordinator@majitrack.com');
  console.log('- operator@majitrack.com');
  console.log('- technician@majitrack.com');
  console.log('- resident@majitrack.com');
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
