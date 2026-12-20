import { PrismaClient } from '../src/generated/prisma/client.js';
import {
  CallStatus,
  ApplicationStatus,
} from '../src/generated/prisma/enums.js';
import { PrismaPg } from '@prisma/adapter-pg';
import { randomUUID } from 'node:crypto';

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.application.deleteMany();
  await prisma.aidCall.deleteMany();

  const aidCallIds = {
    call001: randomUUID(),
    call002: randomUUID(),
    call003: randomUUID(),
    call004: randomUUID(),
    call005: randomUUID(),
    call006: randomUUID(),
    call007: randomUUID(),
    call008: randomUUID(),
    call009: randomUUID(),
    call010: randomUUID(),
    call011: randomUUID(),
    call012: randomUUID(),
    call013: randomUUID(),
    call014: randomUUID(),
    call015: randomUUID(),
    call016: randomUUID(),
    call017: randomUUID(),
    call018: randomUUID(),
  };

  const aidCalls = [
    {
      id: aidCallIds.call001,
      title: 'PUBLIC NOTICE No. 01/2026 — STUDENT TRAINING AID SELECTION',
      modality: 'TRAINING_AID',
      status: CallStatus.OPEN,
      openAt: new Date('2026-12-01T08:00:00'),
      closesAt: new Date('2026-12-20T23:59:59'),
    },
    {
      id: aidCallIds.call002,
      title: 'PUBLIC NOTICE No. 02/2026 — STUDENT TRANSPORTATION AID SELECTION',
      modality: 'TRANSPORTATION_AID',
      status: CallStatus.CLOSED,
      openAt: new Date('2026-11-20T08:00:00'),
      closesAt: new Date('2026-12-15T23:59:59'),
    },
    {
      id: aidCallIds.call003,
      title: 'PUBLIC NOTICE No. 03/2026 — STUDENT HOUSING AID SELECTION',
      modality: 'HOUSING_AID',
      status: CallStatus.CLOSED,
      openAt: new Date('2026-03-01T08:00:00'),
      closesAt: new Date('2026-03-20T23:59:59'),
    },
    {
      id: aidCallIds.call004,
      title: 'PUBLIC NOTICE No. 04/2026 — STUDENT FOOD AID SELECTION',
      modality: 'FOOD_AID',
      status: CallStatus.OPEN,
      openAt: new Date('2026-12-05T08:00:00'),
      closesAt: new Date('2027-01-10T23:59:59'),
    },
    {
      id: aidCallIds.call005,
      title: 'PUBLIC NOTICE No. 05/2026 — EMERGENCY STUDENT FINANCIAL AID',
      modality: 'EMERGENCY_AID',
      status: CallStatus.SUSPENDED,
      openAt: new Date('2026-10-01T08:00:00'),
      closesAt: new Date('2026-10-30T23:59:59'),
    },
    {
      id: aidCallIds.call006,
      title: 'PUBLIC NOTICE No. 06/2026 — EYEWEAR ASSISTANCE PROGRAM',
      modality: 'EYEWEAR_AID',
      status: CallStatus.CLOSED,
      openAt: new Date('2026-05-01T08:00:00'),
      closesAt: new Date('2026-05-15T23:59:59'),
    },
    {
      id: aidCallIds.call007,
      title: 'PUBLIC NOTICE No. 07/2025 — INTERCITY TRANSPORTATION AID',
      modality: 'TRANSPORTATION_AID',
      status: CallStatus.CLOSED,
      openAt: new Date('2025-08-01T08:00:00'),
      closesAt: new Date('2025-08-20T23:59:59'),
    },
    {
      id: aidCallIds.call008,
      title:
        'PUBLIC NOTICE No. 08/2026 — ACADEMIC EVENTS PARTICIPATION SUPPORT',
      modality: 'ACADEMIC_EVENT_SUPPORT',
      status: CallStatus.OPEN,
      openAt: new Date('2026-12-03T08:00:00'),
      closesAt: new Date('2027-02-15T23:59:59'),
    },
    {
      id: aidCallIds.call009,
      title: 'PUBLIC NOTICE No. 09/2026 — DIGITAL INCLUSION AID PROGRAM',
      modality: 'DIGITAL_INCLUSION_AID',
      status: CallStatus.SUSPENDED,
      openAt: new Date('2026-09-01T08:00:00'),
      closesAt: new Date('2026-09-30T23:59:59'),
    },
    {
      id: aidCallIds.call010,
      title: 'PUBLIC NOTICE No. 10/2026 — EDUCATIONAL MATERIALS AID SELECTION',
      modality: 'EDUCATIONAL_MATERIALS_AID',
      status: CallStatus.OPEN,
      openAt: new Date('2026-12-07T08:00:00'),
      closesAt: new Date('2027-01-31T23:59:59'),
    },
    {
      id: aidCallIds.call011,
      title: 'PUBLIC NOTICE No. 11/2025 — STUDENT TRAINING AID SELECTION',
      modality: 'TRAINING_AID',
      status: CallStatus.CLOSED,
      openAt: new Date('2025-08-10T08:00:00'),
      closesAt: new Date('2025-08-30T23:59:59'),
    },
    {
      id: aidCallIds.call012,
      title: 'PUBLIC NOTICE No. 12/2026 — ACADEMIC RETENTION AID SELECTION',
      modality: 'ACADEMIC_RETENTION_AID',
      status: CallStatus.CLOSED,
      openAt: new Date('2026-01-10T08:00:00'),
      closesAt: new Date('2026-01-31T23:59:59'),
    },
    {
      id: aidCallIds.call013,
      title: 'PUBLIC NOTICE No. 13/2026 — STUDENT TRANSPORTATION AID SELECTION',
      modality: 'TRANSPORTATION_AID',
      status: CallStatus.CLOSED,
      openAt: new Date('2026-12-06T08:00:00'),
      closesAt: new Date('2026-12-08T23:59:59'),
    },
    {
      id: aidCallIds.call014,
      title: 'PUBLIC NOTICE No. 14/2026 — STUDENT FOOD AID SELECTION',
      modality: 'FOOD_AID',
      status: CallStatus.OPEN,
      openAt: new Date('2026-12-07T08:00:00'),
      closesAt: new Date('2027-01-15T23:59:59'),
    },
    {
      id: aidCallIds.call015,
      title: 'PUBLIC NOTICE No. 15/2026 — STUDENT HOUSING AID SELECTION',
      modality: 'HOUSING_AID',
      status: CallStatus.CLOSED,
      openAt: new Date('2026-07-01T08:00:00'),
      closesAt: new Date('2026-07-20T23:59:59'),
    },
    {
      id: aidCallIds.call016,
      title:
        'PUBLIC NOTICE No. 16/2026 — SCIENTIFIC OLYMPIAD PARTICIPATION SUPPORT',
      modality: 'ACADEMIC_EVENT_SUPPORT',
      status: CallStatus.CLOSED,
      openAt: new Date('2026-04-01T08:00:00'),
      closesAt: new Date('2026-04-30T23:59:59'),
    },
    {
      id: aidCallIds.call017,
      title: 'PUBLIC NOTICE No. 1/2027 — STUDENT TRAINING AID SELECTION',
      modality: 'TRAINING_AID',
      status: CallStatus.OPEN,
      openAt: new Date('2026-12-10T08:00:00'),
      closesAt: new Date('2027-02-10T23:59:59'),
    },
    {
      id: aidCallIds.call018,
      title: 'PUBLIC NOTICE No. 16/2026 — EMERGENCY STUDENT FINANCIAL AID',
      modality: 'EMERGENCY_AID',
      status: CallStatus.SUSPENDED,
      openAt: new Date('2026-11-01T08:00:00'),
      closesAt: new Date('2026-12-01T23:59:59'),
    },
  ];

  await prisma.aidCall.createMany({
    data: aidCalls,
  });

  const applications = [
    {
      id: randomUUID(),
      callId: aidCallIds.call001,
      studentId: '20231012001',
      status: ApplicationStatus.SUBMITTED,
      submittedAt: new Date('2026-12-02T09:30:00'),
    },
    {
      id: randomUUID(),
      callId: aidCallIds.call001,
      studentId: '20231012002',
      status: ApplicationStatus.SUBMITTED,
      submittedAt: new Date('2026-12-03T14:20:00'),
    },
    {
      id: randomUUID(),
      callId: aidCallIds.call001,
      studentId: '20231012003',
      status: ApplicationStatus.APPROVED,
      submittedAt: new Date('2026-12-04T10:00:00'),
    },
    {
      id: randomUUID(),
      callId: aidCallIds.call001,
      studentId: '20231012004',
      status: ApplicationStatus.REJECTED,
      submittedAt: new Date('2026-12-04T15:45:00'),
    },
    {
      id: randomUUID(),
      callId: aidCallIds.call001,
      studentId: '20231012005',
      status: ApplicationStatus.CANCELLED,
      submittedAt: new Date('2026-12-05T11:00:00'),
    },

    {
      id: randomUUID(),
      callId: aidCallIds.call002,
      studentId: '20231012006',
      status: ApplicationStatus.APPROVED,
      submittedAt: new Date('2026-11-21T08:30:00'),
    },
    {
      id: randomUUID(),
      callId: aidCallIds.call002,
      studentId: '20231012007',
      status: ApplicationStatus.APPROVED,
      submittedAt: new Date('2026-11-22T09:15:00'),
    },
    {
      id: randomUUID(),
      callId: aidCallIds.call002,
      studentId: '20231012008',
      status: ApplicationStatus.SUBMITTED,
      submittedAt: new Date('2026-11-25T13:00:00'),
    },
    {
      id: randomUUID(),
      callId: aidCallIds.call002,
      studentId: '20231012009',
      status: ApplicationStatus.REJECTED,
      submittedAt: new Date('2026-11-27T16:30:00'),
    },

    {
      id: randomUUID(),
      callId: aidCallIds.call003,
      studentId: '20231012010',
      status: ApplicationStatus.APPROVED,
      submittedAt: new Date('2026-03-05T10:00:00'),
    },
    {
      id: randomUUID(),
      callId: aidCallIds.call003,
      studentId: '20231012011',
      status: ApplicationStatus.APPROVED,
      submittedAt: new Date('2026-03-06T11:30:00'),
    },
    {
      id: randomUUID(),
      callId: aidCallIds.call003,
      studentId: '20231012012',
      status: ApplicationStatus.REJECTED,
      submittedAt: new Date('2026-03-08T14:00:00'),
    },
    {
      id: randomUUID(),
      callId: aidCallIds.call003,
      studentId: '20231012013',
      status: ApplicationStatus.CANCELLED,
      submittedAt: new Date('2026-03-09T09:00:00'),
    },

    {
      id: randomUUID(),
      callId: aidCallIds.call004,
      studentId: '20231012014',
      status: ApplicationStatus.SUBMITTED,
      submittedAt: new Date('2026-12-06T08:45:00'),
    },
    {
      id: randomUUID(),
      callId: aidCallIds.call004,
      studentId: '20231012015',
      status: ApplicationStatus.SUBMITTED,
      submittedAt: new Date('2026-12-06T10:20:00'),
    },

    {
      id: randomUUID(),
      callId: aidCallIds.call005,
      studentId: '20231012016',
      status: ApplicationStatus.SUBMITTED,
      submittedAt: new Date('2026-10-05T09:00:00'),
    },
    {
      id: randomUUID(),
      callId: aidCallIds.call005,
      studentId: '20231012017',
      status: ApplicationStatus.APPROVED,
      submittedAt: new Date('2026-10-06T10:00:00'),
    },

    {
      id: randomUUID(),
      callId: aidCallIds.call006,
      studentId: '20231012018',
      status: ApplicationStatus.APPROVED,
      submittedAt: new Date('2026-05-03T08:00:00'),
    },
    {
      id: randomUUID(),
      callId: aidCallIds.call006,
      studentId: '20231012019',
      status: ApplicationStatus.REJECTED,
      submittedAt: new Date('2026-05-05T14:00:00'),
    },

    {
      id: randomUUID(),
      callId: aidCallIds.call007,
      studentId: '20231012020',
      status: ApplicationStatus.APPROVED,
      submittedAt: new Date('2025-08-05T08:00:00'),
    },

    {
      id: randomUUID(),
      callId: aidCallIds.call008,
      studentId: '20231012021',
      status: ApplicationStatus.SUBMITTED,
      submittedAt: new Date('2026-12-04T09:00:00'),
    },
    {
      id: randomUUID(),
      callId: aidCallIds.call008,
      studentId: '20231012022',
      status: ApplicationStatus.CANCELLED,
      submittedAt: new Date('2026-12-05T11:00:00'),
    },

    {
      id: randomUUID(),
      callId: aidCallIds.call009,
      studentId: '20231012023',
      status: ApplicationStatus.SUBMITTED,
      submittedAt: new Date('2026-09-05T10:00:00'),
    },
    {
      id: randomUUID(),
      callId: aidCallIds.call009,
      studentId: '20231012024',
      status: ApplicationStatus.REJECTED,
      submittedAt: new Date('2026-09-07T15:00:00'),
    },

    {
      id: randomUUID(),
      callId: aidCallIds.call010,
      studentId: '20231012025',
      status: ApplicationStatus.SUBMITTED,
      submittedAt: new Date('2026-12-07T09:00:00'),
    },

    {
      id: randomUUID(),
      callId: aidCallIds.call011,
      studentId: '20231012026',
      status: ApplicationStatus.APPROVED,
      submittedAt: new Date('2025-08-15T10:00:00'),
    },
    {
      id: randomUUID(),
      callId: aidCallIds.call011,
      studentId: '20231012027',
      status: ApplicationStatus.REJECTED,
      submittedAt: new Date('2025-08-18T13:00:00'),
    },

    {
      id: randomUUID(),
      callId: aidCallIds.call012,
      studentId: '20231012028',
      status: ApplicationStatus.APPROVED,
      submittedAt: new Date('2026-01-15T09:00:00'),
    },
    {
      id: randomUUID(),
      callId: aidCallIds.call012,
      studentId: '20231012029',
      status: ApplicationStatus.APPROVED,
      submittedAt: new Date('2026-01-16T10:30:00'),
    },
    {
      id: randomUUID(),
      callId: aidCallIds.call012,
      studentId: '20231012030',
      status: ApplicationStatus.CANCELLED,
      submittedAt: new Date('2026-01-18T14:00:00'),
    },

    {
      id: randomUUID(),
      callId: aidCallIds.call013,
      studentId: '20231012031',
      status: ApplicationStatus.SUBMITTED,
      submittedAt: new Date('2026-12-06T09:00:00'),
    },
    {
      id: randomUUID(),
      callId: aidCallIds.call013,
      studentId: '20231012032',
      status: ApplicationStatus.SUBMITTED,
      submittedAt: new Date('2026-12-07T10:00:00'),
    },

    {
      id: randomUUID(),
      callId: aidCallIds.call014,
      studentId: '20231012033',
      status: ApplicationStatus.SUBMITTED,
      submittedAt: new Date('2026-12-07T11:00:00'),
    },

    {
      id: randomUUID(),
      callId: aidCallIds.call015,
      studentId: '20231012034',
      status: ApplicationStatus.APPROVED,
      submittedAt: new Date('2026-07-05T09:00:00'),
    },
    {
      id: randomUUID(),
      callId: aidCallIds.call015,
      studentId: '20231012035',
      status: ApplicationStatus.REJECTED,
      submittedAt: new Date('2026-07-08T14:00:00'),
    },

    {
      id: randomUUID(),
      callId: aidCallIds.call016,
      studentId: '20231012036',
      status: ApplicationStatus.APPROVED,
      submittedAt: new Date('2026-04-10T08:00:00'),
    },

    {
      id: randomUUID(),
      callId: aidCallIds.call018,
      studentId: '20231012037',
      status: ApplicationStatus.SUBMITTED,
      submittedAt: new Date('2026-11-05T10:00:00'),
    },
  ];

  await prisma.application.createMany({
    data: applications,
  });
}

main()
  .catch((error) => {
    console.error('Error:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
