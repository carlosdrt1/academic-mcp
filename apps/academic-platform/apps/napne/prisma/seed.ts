import {
  PrismaClient,
  RequestPriority,
  RequestStatus,
  TechnologyStatus,
} from '../src/generated/prisma/client.js';
import { PrismaPg } from '@prisma/adapter-pg';
import dotenv from 'dotenv';
import type {
  AssistiveTechnologyCreateManyInput,
  RequestCreateManyInput,
} from '../src/generated/prisma/models.js';

dotenv.config({
  path: 'apps/napne/.env',
});

const connectionString = process.env.DATABASE_URL;

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.followUp.deleteMany();
  await prisma.request.deleteMany();
  await prisma.assistiveTechnology.deleteMany();

  const technologyIds = {
    technology1: crypto.randomUUID(),
    technology2: crypto.randomUUID(),
    technology3: crypto.randomUUID(),
    technology4: crypto.randomUUID(),
    technology5: crypto.randomUUID(),
    technology6: crypto.randomUUID(),
    technology7: crypto.randomUUID(),
    technology8: crypto.randomUUID(),
  } as const;

  const requestIds = {
    request1: crypto.randomUUID(),
    request2: crypto.randomUUID(),
    request3: crypto.randomUUID(),
    request4: crypto.randomUUID(),
    request5: crypto.randomUUID(),
    request6: crypto.randomUUID(),
    request7: crypto.randomUUID(),
    request8: crypto.randomUUID(),
    request9: crypto.randomUUID(),
    request10: crypto.randomUUID(),
  } as const;

  const technologies: AssistiveTechnologyCreateManyInput[] = [
    {
      id: technologyIds.technology1,
      name: 'Screen Reader',
      description:
        'Software that reads aloud content displayed on the screen, supporting access to digital information.',
      type: 'SCREEN_READER',
      quantity: 10,
      availableQuantity: 7,
      status: TechnologyStatus.AVAILABLE,
    },
    {
      id: technologyIds.technology2,
      name: 'Large-Print Keyboard',
      description:
        'Keyboard with enlarged keys and high-contrast labels to facilitate identification and use.',
      type: 'ADAPTED_KEYBOARD',
      quantity: 6,
      availableQuantity: 2,
      status: TechnologyStatus.IN_USE,
    },
    {
      id: technologyIds.technology3,
      name: 'Electronic Magnifier',
      description:
        'Electronic device designed to magnify text, images, and other printed materials.',
      type: 'SCREEN_MAGNIFIER',
      quantity: 3,
      availableQuantity: 0,
      status: TechnologyStatus.UNDER_MAINTENANCE,
    },
    {
      id: technologyIds.technology4,
      name: 'Adapted Mouse',
      description:
        'Pointing device designed to support alternative interaction methods and different motor needs.',
      type: 'ADAPTED_MOUSE',
      quantity: 5,
      availableQuantity: 4,
      status: TechnologyStatus.AVAILABLE,
    },
    {
      id: technologyIds.technology5,
      name: 'Refreshable Braille Display',
      description:
        'Electronic device that converts digital text into tactile Braille characters.',
      type: 'BRAILLE_DISPLAY',
      quantity: 2,
      availableQuantity: 1,
      status: TechnologyStatus.IN_USE,
    },
    {
      id: technologyIds.technology6,
      name: 'Speech-to-Text Software',
      description:
        'Assistive software that converts spoken language into written text to support communication and document creation.',
      type: 'SPEECH_TO_TEXT',
      quantity: 12,
      availableQuantity: 10,
      status: TechnologyStatus.AVAILABLE,
    },
    {
      id: technologyIds.technology7,
      name: 'Alternative Communication Device',
      description:
        'Communication device designed to support individuals who experience difficulties with spoken communication.',
      type: 'AUGMENTATIVE_COMMUNICATION',
      quantity: 4,
      availableQuantity: 0,
      status: TechnologyStatus.UNAVAILABLE,
    },
    {
      id: technologyIds.technology8,
      name: 'Ergonomic Workstation',
      description:
        'Adapted workstation designed to improve accessibility, positioning, and comfort during computer use.',
      type: 'ERGONOMIC_EQUIPMENT',
      quantity: 3,
      availableQuantity: 2,
      status: TechnologyStatus.AVAILABLE,
    },
  ];

  await prisma.assistiveTechnology.createMany({
    data: technologies,
  });

  const requests: RequestCreateManyInput[] = [
    {
      id: requestIds.request1,
      title: 'Screen Reader Access Request',
      description:
        'Request for access to screen reading software to support the use of digital learning materials.',
      category: 'ACCESSIBLE_SOFTWARE',
      priority: RequestPriority.HIGH,
      status: RequestStatus.OPEN,
      requesterId: '20231012001',
      technologyId: technologyIds.technology1,
    },
    {
      id: requestIds.request2,
      title: 'Electronic Magnifier Assessment',
      description:
        'Request for an assessment of electronic magnification resources to improve access to printed educational materials.',
      category: 'MAGNIFICATION_RESOURCE',
      priority: RequestPriority.MEDIUM,
      status: RequestStatus.UNDER_REVIEW,
      requesterId: '20241212001',
      technologyId: technologyIds.technology3,
    },
    {
      id: requestIds.request3,
      title: 'Adapted Keyboard Assignment',
      description:
        'Request for an adapted keyboard to support computer interaction and academic activities.',
      category: 'ADAPTED_EQUIPMENT',
      priority: RequestPriority.HIGH,
      status: RequestStatus.IN_PROGRESS,
      requesterId: '20241212002',
      technologyId: technologyIds.technology2,
    },
    {
      id: requestIds.request4,
      title: 'Braille Display Availability',
      description:
        'Request for a refreshable Braille display to facilitate access to digital documents.',
      category: 'BRAILLE_ACCESSIBILITY',
      priority: RequestPriority.URGENT,
      status: RequestStatus.OPEN,
      requesterId: '20231012002',
      technologyId: technologyIds.technology5,
    },
    {
      id: requestIds.request5,
      title: 'Speech Recognition Software Evaluation',
      description:
        'Request to evaluate speech recognition software as an alternative input method for academic tasks.',
      category: 'ACCESSIBLE_SOFTWARE',
      priority: RequestPriority.LOW,
      status: RequestStatus.UNDER_REVIEW,
      requesterId: '20241212003',
      technologyId: technologyIds.technology6,
    },
    {
      id: requestIds.request6,
      title: 'Alternative Communication Device Setup',
      description:
        'Request for configuration and delivery of an alternative communication device.',
      category: 'COMMUNICATION_SUPPORT',
      priority: RequestPriority.URGENT,
      status: RequestStatus.IN_PROGRESS,
      requesterId: '20231012003',
      technologyId: technologyIds.technology7,
    },
    {
      id: requestIds.request7,
      title: 'Screen Reader Installation',
      description:
        'Request for installation and initial configuration of screen reading software on an accessible workstation.',
      category: 'ACCESSIBLE_SOFTWARE',
      priority: RequestPriority.MEDIUM,
      status: RequestStatus.COMPLETED,
      requesterId: '20241212004',
      technologyId: technologyIds.technology1,
    },
    {
      id: requestIds.request8,
      title: 'Ergonomic Workstation Setup',
      description:
        'Request for an adapted workstation to improve accessibility and comfort during computer-based activities.',
      category: 'ERGONOMIC_ADAPTATION',
      priority: RequestPriority.HIGH,
      status: RequestStatus.COMPLETED,
      requesterId: '20231012004',
      technologyId: technologyIds.technology8,
    },
    {
      id: requestIds.request9,
      title: 'Adapted Mouse Replacement',
      description:
        'Request for an adapted mouse to replace equipment that is no longer required.',
      category: 'EQUIPMENT_REPLACEMENT',
      priority: RequestPriority.LOW,
      status: RequestStatus.CANCELLED,
      requesterId: '20241212005',
      technologyId: technologyIds.technology4,
    },
    {
      id: requestIds.request10,
      title: 'Braille Accessibility Consultation',
      description:
        'Request for an accessibility consultation regarding the use of Braille resources in academic activities.',
      category: 'ACCESSIBILITY_CONSULTATION',
      priority: RequestPriority.MEDIUM,
      status: RequestStatus.CANCELLED,
      requesterId: '20231012005',
      technologyId: technologyIds.technology5,
    },
  ];

  await prisma.request.createMany({
    data: requests,
  });

  await prisma.followUp.createMany({
    data: [
      {
        id: crypto.randomUUID(),
        description:
          'Request received and forwarded to the assistive technology team.',
        outcome: 'Initial assessment scheduled.',
        date: new Date('2026-12-02T13:00:00.000Z'),
        responsibleId: '20241212001',
        status: 'SCHEDULED',
        requestId: requestIds.request1,
      },
      {
        id: crypto.randomUUID(),
        description:
          'Initial evaluation of the available magnification equipment.',
        outcome: 'Equipment referred for technical maintenance.',
        date: new Date('2026-12-03T14:30:00.000Z'),
        responsibleId: '20241212002',
        status: 'RECORDED',
        requestId: requestIds.request2,
      },
      {
        id: crypto.randomUUID(),
        description:
          'Assessment of the users requirements for adapted keyboard usage.',
        outcome: 'Equipment assignment initiated.',
        date: new Date('2026-12-04T10:00:00.000Z'),
        responsibleId: '20241212003',
        status: 'RECORDED',
        requestId: requestIds.request3,
      },
      {
        id: crypto.randomUUID(),
        description:
          'Verification of the availability of a refreshable Braille display.',
        outcome: 'Priority assigned due to accessibility requirements.',
        date: new Date('2026-12-05T09:00:00.000Z'),
        responsibleId: '20241212001',
        status: 'PENDING',
        requestId: requestIds.request4,
      },
      {
        id: crypto.randomUUID(),
        description:
          'Technical evaluation of speech recognition software options.',
        outcome: 'Evaluation report requested.',
        date: new Date('2026-12-06T11:30:00.000Z'),
        responsibleId: '20241212002',
        status: 'RECORDED',
        requestId: requestIds.request5,
      },
      {
        id: crypto.randomUUID(),
        description:
          'Initial configuration of the alternative communication device.',
        outcome: 'Configuration process started.',
        date: new Date('2026-12-07T13:00:00.000Z'),
        responsibleId: '20241212003',
        status: 'IN_PROGRESS',
        requestId: requestIds.request6,
      },
      {
        id: crypto.randomUUID(),
        description:
          'Screen reader installation and accessibility configuration completed.',
        outcome: 'Software successfully installed and tested.',
        date: new Date('2026-12-08T15:00:00.000Z'),
        responsibleId: '20241212004',
        status: 'COMPLETED',
        requestId: requestIds.request7,
      },
      {
        id: crypto.randomUUID(),
        description: 'Ergonomic workstation delivered and configured.',
        outcome: 'Workstation setup completed successfully.',
        date: new Date('2026-12-09T10:00:00.000Z'),
        responsibleId: '20241212005',
        status: 'COMPLETED',
        requestId: requestIds.request8,
      },
      {
        id: crypto.randomUUID(),
        description:
          'Requester informed the team that the equipment replacement is no longer necessary.',
        outcome: 'Cancellation request acknowledged.',
        date: new Date('2026-12-10T09:30:00.000Z'),
        responsibleId: '20241212001',
        status: 'CANCELLED',
        requestId: requestIds.request9,
      },
      {
        id: crypto.randomUUID(),
        description: 'Requester withdrew the consultation request.',
        outcome: 'Request closed following withdrawal.',
        date: new Date('2026-12-11T14:00:00.000Z'),
        responsibleId: '20241212002',
        status: 'CANCELLED',
        requestId: requestIds.request10,
      },
      {
        id: crypto.randomUUID(),
        description:
          'Follow-up meeting to review screen reader compatibility with academic platforms.',
        outcome: 'Compatibility tests will be performed.',
        date: new Date('2026-12-15T13:00:00.000Z'),
        responsibleId: '20241212003',
        status: 'SCHEDULED',
        requestId: requestIds.request1,
      },
      {
        id: crypto.randomUUID(),
        description:
          'Technical inspection of the electronic magnifier after maintenance.',
        outcome: 'Awaiting the maintenance teams technical report.',
        date: new Date('2026-12-18T10:00:00.000Z'),
        responsibleId: '20241212004',
        status: 'PENDING',
        requestId: requestIds.request2,
      },
      {
        id: crypto.randomUUID(),
        description:
          'Monitoring of the adapted keyboard during regular academic activities.',
        outcome: 'Initial usage feedback collected.',
        date: new Date('2026-12-19T14:00:00.000Z'),
        responsibleId: '20241212005',
        status: 'RECORDED',
        requestId: requestIds.request3,
      },
      {
        id: crypto.randomUUID(),
        description:
          'Scheduled meeting to discuss the Braille display assignment.',
        outcome: 'Meeting scheduled with the responsible team.',
        date: new Date('2026-12-22T09:00:00.000Z'),
        responsibleId: '20241212001',
        status: 'SCHEDULED',
        requestId: requestIds.request4,
      },
      {
        id: crypto.randomUUID(),
        description:
          'Follow-up session to review the alternative communication device configuration.',
        outcome: 'Additional configuration and user testing planned.',
        date: new Date('2026-12-23T13:30:00.000Z'),
        responsibleId: '20241212002',
        status: 'SCHEDULED',
        requestId: requestIds.request6,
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
