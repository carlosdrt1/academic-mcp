import {
  LoanStatus,
  PrismaClient,
  SolicitationStatus,
} from '../src/generated/prisma/client.js';
import { PrismaPg } from '@prisma/adapter-pg';
import dotenv from 'dotenv';

dotenv.config({
  path: 'apps/library/.env',
});

const connectionString = process.env.DATABASE_URL;

const adapter = new PrismaPg({
  connectionString,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.loan.deleteMany();
  await prisma.solicitation.deleteMany();
  await prisma.material.deleteMany();

  const materialIds = {
    material1: crypto.randomUUID(),
    material2: crypto.randomUUID(),
    material3: crypto.randomUUID(),
    material4: crypto.randomUUID(),
    material5: crypto.randomUUID(),
    material6: crypto.randomUUID(),
  } as const;

  const materials = [
    {
      id: materialIds.material1,
      title: 'Introduction to Programming',
      author: 'Robert C. Martin',
      category: 'Technology',
      type: 'Book',
      description:
        'Introductory material covering programming fundamentals and best practices.',
      accessibleFormat: 'PRINTED',
      totalQuantity: 8,
      availableQuantity: 5,
      campusId: 'acopiara',
    },
    {
      id: materialIds.material2,
      title: 'Algorithms and Data Structures',
      author: 'Thomas H. Cormen',
      category: 'Technology',
      type: 'Book',
      description:
        'Reference material for studying algorithms, data structures, and complexity analysis.',
      accessibleFormat: 'PRINTED',
      totalQuantity: 5,
      availableQuantity: 4,
      campusId: 'acopiara',
    },
    {
      id: materialIds.material3,
      title: 'Accessibility in Education',
      author: 'Maria Teresa Eglér Mantoan',
      category: 'Education',
      type: 'Book',
      description:
        'Discussions on inclusion, accessibility, and educational practices.',
      accessibleFormat: 'DIGITAL',
      totalQuantity: 4,
      availableQuantity: 4,
      campusId: 'acopiara',
    },
    {
      id: materialIds.material4,
      title: 'Academic Formatting Guidelines',
      author: 'IFCE Library',
      category: 'Research',
      type: 'Manual',
      description: 'Guidelines for preparing and formatting academic papers.',
      accessibleFormat: 'PDF',
      totalQuantity: 3,
      availableQuantity: 3,
      campusId: 'acopiara',
    },
    {
      id: materialIds.material5,
      title: 'Fundamentals of Computer Networks',
      author: 'Andrew S. Tanenbaum',
      category: 'Technology',
      type: 'Book',
      description:
        'Reference material covering networks, protocols, and communication architecture.',
      accessibleFormat: 'PRINTED',
      totalQuantity: 6,
      availableQuantity: 6,
      campusId: 'acopiara',
    },
    {
      id: materialIds.material6,
      title: 'Accessible Reading Guide',
      author: null,
      category: 'Accessibility',
      type: 'Guide',
      description:
        'Guide providing information about accessible resources and formats available in the library.',
      accessibleFormat: 'BRAILLE',
      totalQuantity: 2,
      availableQuantity: 2,
      campusId: 'acopiara',
    },
  ];

  await prisma.material.createMany({
    data: materials,
  });

  const loans = [
    {
      id: crypto.randomUUID(),
      userId: '20231012001',
      materialId: materialIds.material1,
      loanDate: new Date('2026-12-01T09:00:00.000Z'),
      dueDate: new Date('2026-12-15T23:59:00.000Z'),
      status: LoanStatus.ACTIVE,
      campusId: 'acopiara',
    },
    {
      id: crypto.randomUUID(),
      userId: '20231012002',
      materialId: materialIds.material1,
      loanDate: new Date('2026-12-02T10:00:00.000Z'),
      dueDate: new Date('2026-12-16T23:59:00.000Z'),
      status: LoanStatus.ACTIVE,
      campusId: 'acopiara',
    },
    {
      id: crypto.randomUUID(),
      userId: '20231012003',
      materialId: materialIds.material1,
      loanDate: new Date('2026-11-10T09:00:00.000Z'),
      dueDate: new Date('2026-11-20T23:59:00.000Z'),
      status: LoanStatus.OVERDUE,
      campusId: 'acopiara',
    },
    {
      id: crypto.randomUUID(),
      userId: '20231012004',
      materialId: materialIds.material2,
      loanDate: new Date('2026-12-03T13:00:00.000Z'),
      dueDate: new Date('2026-12-17T23:59:00.000Z'),
      status: LoanStatus.ACTIVE,
      campusId: 'acopiara',
    },
    {
      id: crypto.randomUUID(),
      userId: '20231012005',
      materialId: materialIds.material3,
      loanDate: new Date('2026-10-01T09:00:00.000Z'),
      dueDate: new Date('2026-10-15T23:59:00.000Z'),
      returnedAt: new Date('2026-10-12T14:30:00.000Z'),
      status: LoanStatus.RETURNED,
      campusId: 'acopiara',
    },
    {
      id: crypto.randomUUID(),
      userId: '20231012006',
      materialId: materialIds.material4,
      loanDate: new Date('2026-11-01T09:00:00.000Z'),
      dueDate: new Date('2026-11-15T23:59:00.000Z'),
      status: LoanStatus.CANCELLED,
      campusId: 'acopiara',
    },
  ];

  await prisma.loan.createMany({
    data: loans,
  });

  const solicitations = [
    {
      id: crypto.randomUUID(),
      title: 'Acquisition of Programming Books',
      description:
        'Request for new programming titles to support the curriculum of technology programs.',
      requestingSector: 'Computer Science Department',
      requesterId: 'staff-001',
      status: SolicitationStatus.OPEN,
      campusId: 'acopiara',
    },
    {
      id: crypto.randomUUID(),
      title: 'Availability of Materials in PDF Format',
      description:
        'Request to increase the availability of accessible digital materials for students.',
      requestingSector: 'Accessibility Support Center',
      requesterId: 'staff-002',
      status: SolicitationStatus.UNDER_REVIEW,
      campusId: 'acopiara',
    },
    {
      id: crypto.randomUUID(),
      title: 'Replacement of Algorithms Textbook Copies',
      description: 'Request for replacement copies to meet borrowing demand.',
      requestingSector: 'Computer Science Department',
      requesterId: 'staff-003',
      status: SolicitationStatus.FULFILLED,
      campusId: 'acopiara',
    },
    {
      id: crypto.randomUUID(),
      title: 'Acquisition of Literature Books',
      description:
        'Request for the acquisition of literary works for the library collection.',
      requestingSector: 'Academic Affairs Department',
      requesterId: 'staff-004',
      status: SolicitationStatus.REJECTED,
      campusId: 'acopiara',
    },
    {
      id: crypto.randomUUID(),
      title: 'Improvement of the Reading Area',
      description:
        'Request for an assessment and improvements to the library reading and study area.',
      requestingSector: 'Student Representation',
      requesterId: '20231012007',
      status: SolicitationStatus.CANCELLED,
      campusId: 'acopiara',
    },
  ];

  await prisma.solicitation.createMany({
    data: solicitations,
  });

  console.info('Library API seed executed successfully.');
}

main()
  .catch((error) => {
    console.error('Error executing Library API seed:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
