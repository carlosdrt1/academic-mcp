import {
  PrismaClient,
  RequestPriority,
  RequestStatus,
  TechnologyStatus,
} from '../src/generated/prisma/client.js';
import { PrismaPg } from '@prisma/adapter-pg';
import dotenv from 'dotenv';

dotenv.config({
  path: 'apps/napne/.env',
});

const connectionString = process.env.DATABASE_URL;

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

async function main() {
  // Delete records in the required order to respect foreign key constraints.
  await prisma.followUp.deleteMany();
  await prisma.request.deleteMany();
  await prisma.assistiveTechnology.deleteMany();

  const technologyIds = {
    technology1: crypto.randomUUID(),
    technology2: crypto.randomUUID(),
    technology3: crypto.randomUUID(),
    technology4: crypto.randomUUID(),
  } as const;

  const requestIds = {
    request1: crypto.randomUUID(),
    request2: crypto.randomUUID(),
    request3: crypto.randomUUID(),
  } as const;

  const technologies = [
    {
      id: technologyIds.technology1,
      name: 'Screen Reader',
      description: 'Software that reads aloud content displayed on the screen.',
      type: 'SCREEN_READER',
      quantity: 10,
      availableQuantity: 8,
      status: TechnologyStatus.AVAILABLE,
      campusId: 'acopiara',
    },
    {
      id: technologyIds.technology2,
      name: 'Large-Print Keyboard',
      description:
        'Keyboard with enlarged keys to facilitate identification and use.',
      type: 'ADAPTED_KEYBOARD',
      quantity: 4,
      availableQuantity: 2,
      status: TechnologyStatus.IN_USE,
      campusId: 'acopiara',
    },
    {
      id: technologyIds.technology3,
      name: 'Electronic Magnifier',
      description:
        'Device designed to magnify text and other printed materials.',
      type: 'SCREEN_MAGNIFIER',
      quantity: 2,
      availableQuantity: 0,
      status: TechnologyStatus.UNDER_MAINTENANCE,
      campusId: 'acopiara',
    },
    {
      id: technologyIds.technology4,
      name: 'Adapted Mouse',
      description:
        'Pointing device adapted to support different interaction methods.',
      type: 'ADAPTED_MOUSE',
      quantity: 5,
      availableQuantity: 5,
      status: TechnologyStatus.AVAILABLE,
      campusId: 'acopiara',
    },
  ];

  await prisma.assistiveTechnology.createMany({ data: technologies });

  const requests = [
    {
      id: requestIds.request1,
      title: 'Screen Reader Availability',
      description:
        'Request for a screen reading solution to support access to digital learning materials.',
      category: 'ACCESSIBLE_SOFTWARE',
      priority: RequestPriority.HIGH,
      status: RequestStatus.OPEN,
      campusId: 'acopiara',
      requesterId: '20231012001',
      technologyId: technologyIds.technology1,
    },
    {
      id: requestIds.request2,
      title: 'Magnification Resource Assessment',
      description:
        'Request to assess the availability of resources for magnifying learning materials.',
      category: 'MAGNIFICATION_RESOURCE',
      priority: RequestPriority.MEDIUM,
      status: RequestStatus.UNDER_REVIEW,
      campusId: 'acopiara',
      requesterId: '20241212001',
      technologyId: technologyIds.technology3,
    },
    {
      id: requestIds.request3,
      title: 'Adapted Keyboard Usage Monitoring',
      description:
        'Record of operational monitoring of assistive technology usage.',
      category: 'USAGE_MONITORING',
      priority: RequestPriority.LOW,
      status: RequestStatus.IN_PROGRESS,
      campusId: 'acopiara',
      requesterId: '20241212002',
      technologyId: technologyIds.technology2,
    },
  ];

  await prisma.request.createMany({ data: requests });

  await prisma.followUp.createMany({
    data: [
      {
        id: crypto.randomUUID(),
        description:
          'Request received and forwarded to the responsible team for assessment.',
        outcome: 'Initial assessment scheduled.',
        date: new Date('2026-12-02T13:00:00.000Z'),
        responsibleId: '20241212001',
        status: 'SCHEDULED',
        requestId: requestIds.request1,
      },
      {
        id: crypto.randomUUID(),
        description: 'Verification of equipment availability on campus.',
        outcome: 'Equipment referred for maintenance.',
        date: new Date('2026-12-03T14:30:00.000Z'),
        responsibleId: '20241212002',
        status: 'RECORDED',
        requestId: requestIds.request2,
      },
      {
        id: crypto.randomUUID(),
        description:
          'Record of monitoring the use of the provided assistive resource.',
        outcome: 'Monitoring will continue according to operational needs.',
        date: new Date('2026-12-04T10:00:00.000Z'),
        responsibleId: '20241212003',
        status: 'RECORDED',
        requestId: requestIds.request3,
      },
    ],
  });
}

main()
  .catch((error) => {
    console.error('Error executing NAPNE API seed:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
