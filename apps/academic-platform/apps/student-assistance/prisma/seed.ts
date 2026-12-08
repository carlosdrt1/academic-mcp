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
      title: 'Edital de Auxílio Formação 2026.2',
      modality: 'AUXILIO_FORMACAO',
      status: CallStatus.OPEN,
      openAt: new Date('2026-12-01T08:00:00'),
      closesAt: new Date('2026-12-20T23:59:59'),
    },
    {
      id: aidCallIds.call002,
      title: 'Edital de Auxílio Transporte - Campus Fortaleza',
      modality: 'AUXILIO_TRANSPORTE',
      status: CallStatus.OPEN,
      openAt: new Date('2026-11-20T08:00:00'),
      closesAt: new Date('2026-12-15T23:59:59'),
    },
    {
      id: aidCallIds.call003,
      title: 'Edital de Auxílio Moradia 2026',
      modality: 'AUXILIO_MORADIA',
      status: CallStatus.CLOSED,
      openAt: new Date('2026-03-01T08:00:00'),
      closesAt: new Date('2026-03-20T23:59:59'),
    },
    {
      id: aidCallIds.call004,
      title: 'Edital de Auxílio Alimentação',
      modality: 'AUXILIO_ALIMENTACAO',
      status: CallStatus.OPEN,
      openAt: new Date('2026-12-05T08:00:00'),
      closesAt: new Date('2027-01-10T23:59:59'),
    },
    {
      id: aidCallIds.call005,
      title: 'Edital de Auxílio Emergencial Estudantil',
      modality: 'AUXILIO_EMERGENCIAL',
      status: CallStatus.SUSPENDED,
      openAt: new Date('2026-10-01T08:00:00'),
      closesAt: new Date('2026-10-30T23:59:59'),
    },
    {
      id: aidCallIds.call006,
      title: 'Edital de Auxílio Óculos 2026',
      modality: 'AUXILIO_OCULOS',
      status: CallStatus.CLOSED,
      openAt: new Date('2026-05-01T08:00:00'),
      closesAt: new Date('2026-05-15T23:59:59'),
    },
    {
      id: aidCallIds.call007,
      title: 'Edital de Auxílio Transporte Intermunicipal',
      modality: 'AUXILIO_TRANSPORTE',
      status: CallStatus.CLOSED,
      openAt: new Date('2025-08-01T08:00:00'),
      closesAt: new Date('2025-08-20T23:59:59'),
    },
    {
      id: aidCallIds.call008,
      title: 'Edital de Incentivo à Participação em Eventos Acadêmicos',
      modality: 'AUXILIO_EVENTO',
      status: CallStatus.OPEN,
      openAt: new Date('2026-12-03T08:00:00'),
      closesAt: new Date('2027-02-15T23:59:59'),
    },
    {
      id: aidCallIds.call009,
      title: 'Edital de Auxílio Inclusão Digital',
      modality: 'AUXILIO_INCLUSAO_DIGITAL',
      status: CallStatus.SUSPENDED,
      openAt: new Date('2026-09-01T08:00:00'),
      closesAt: new Date('2026-09-30T23:59:59'),
    },
    {
      id: aidCallIds.call010,
      title: 'Edital de Auxílio Material Didático 2027.1',
      modality: 'AUXILIO_MATERIAL_DIDATICO',
      status: CallStatus.OPEN,
      openAt: new Date('2026-12-07T08:00:00'),
      closesAt: new Date('2027-01-31T23:59:59'),
    },
    {
      id: aidCallIds.call011,
      title: 'Edital de Auxílio Formação 2025.2',
      modality: 'AUXILIO_FORMACAO',
      status: CallStatus.CLOSED,
      openAt: new Date('2025-08-10T08:00:00'),
      closesAt: new Date('2025-08-30T23:59:59'),
    },
    {
      id: aidCallIds.call012,
      title: 'Edital de Auxílio Permanência Estudantil',
      modality: 'AUXILIO_PERMANENCIA',
      status: CallStatus.CLOSED,
      openAt: new Date('2026-01-10T08:00:00'),
      closesAt: new Date('2026-01-31T23:59:59'),
    },
    {
      id: aidCallIds.call013,
      title: 'Edital de Auxílio Transporte - Campus Acopiara',
      modality: 'AUXILIO_TRANSPORTE',
      status: CallStatus.OPEN,
      openAt: new Date('2026-12-06T08:00:00'),
      closesAt: new Date('2026-12-08T23:59:59'),
    },
    {
      id: aidCallIds.call014,
      title: 'Edital de Auxílio Alimentação - Campus Iguatu',
      modality: 'AUXILIO_ALIMENTACAO',
      status: CallStatus.OPEN,
      openAt: new Date('2026-12-07T08:00:00'),
      closesAt: new Date('2027-01-15T23:59:59'),
    },
    {
      id: aidCallIds.call015,
      title: 'Edital de Auxílio Moradia - Campus Crato',
      modality: 'AUXILIO_MORADIA',
      status: CallStatus.CLOSED,
      openAt: new Date('2026-07-01T08:00:00'),
      closesAt: new Date('2026-07-20T23:59:59'),
    },
    {
      id: aidCallIds.call016,
      title: 'Edital de Apoio à Participação em Olimpíadas Científicas',
      modality: 'AUXILIO_EVENTO',
      status: CallStatus.CLOSED,
      openAt: new Date('2026-04-01T08:00:00'),
      closesAt: new Date('2026-04-30T23:59:59'),
    },
    {
      id: aidCallIds.call017,
      title: 'Edital de Auxílio Formação 2027.1',
      modality: 'AUXILIO_FORMACAO',
      status: CallStatus.OPEN,
      openAt: new Date('2027-01-10T08:00:00'),
      closesAt: new Date('2027-02-10T23:59:59'),
    },
    {
      id: aidCallIds.call018,
      title: 'Edital de Auxílio Emergencial - Campus Sobral',
      modality: 'AUXILIO_EMERGENCIAL',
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
      studentId: 'student-001',
      status: ApplicationStatus.SUBMITTED,
      submittedAt: new Date('2026-12-02T09:30:00'),
    },
    {
      id: randomUUID(),
      callId: aidCallIds.call001,
      studentId: 'student-002',
      status: ApplicationStatus.SUBMITTED,
      submittedAt: new Date('2026-12-03T14:20:00'),
    },
    {
      id: randomUUID(),
      callId: aidCallIds.call001,
      studentId: 'student-003',
      status: ApplicationStatus.APPROVED,
      submittedAt: new Date('2026-12-04T10:00:00'),
    },
    {
      id: randomUUID(),
      callId: aidCallIds.call001,
      studentId: 'student-004',
      status: ApplicationStatus.REJECTED,
      submittedAt: new Date('2026-12-04T15:45:00'),
    },
    {
      id: randomUUID(),
      callId: aidCallIds.call001,
      studentId: 'student-005',
      status: ApplicationStatus.CANCELLED,
      submittedAt: new Date('2026-12-05T11:00:00'),
    },

    {
      id: randomUUID(),
      callId: aidCallIds.call002,
      studentId: 'student-006',
      status: ApplicationStatus.APPROVED,
      submittedAt: new Date('2026-11-21T08:30:00'),
    },
    {
      id: randomUUID(),
      callId: aidCallIds.call002,
      studentId: 'student-007',
      status: ApplicationStatus.APPROVED,
      submittedAt: new Date('2026-11-22T09:15:00'),
    },
    {
      id: randomUUID(),
      callId: aidCallIds.call002,
      studentId: 'student-008',
      status: ApplicationStatus.SUBMITTED,
      submittedAt: new Date('2026-11-25T13:00:00'),
    },
    {
      id: randomUUID(),
      callId: aidCallIds.call002,
      studentId: 'student-009',
      status: ApplicationStatus.REJECTED,
      submittedAt: new Date('2026-11-27T16:30:00'),
    },

    {
      id: randomUUID(),
      callId: aidCallIds.call003,
      studentId: 'student-010',
      status: ApplicationStatus.APPROVED,
      submittedAt: new Date('2026-03-05T10:00:00'),
    },
    {
      id: randomUUID(),
      callId: aidCallIds.call003,
      studentId: 'student-011',
      status: ApplicationStatus.APPROVED,
      submittedAt: new Date('2026-03-06T11:30:00'),
    },
    {
      id: randomUUID(),
      callId: aidCallIds.call003,
      studentId: 'student-012',
      status: ApplicationStatus.REJECTED,
      submittedAt: new Date('2026-03-08T14:00:00'),
    },
    {
      id: randomUUID(),
      callId: aidCallIds.call003,
      studentId: 'student-013',
      status: ApplicationStatus.CANCELLED,
      submittedAt: new Date('2026-03-09T09:00:00'),
    },

    {
      id: randomUUID(),
      callId: aidCallIds.call004,
      studentId: 'student-014',
      status: ApplicationStatus.SUBMITTED,
      submittedAt: new Date('2026-12-06T08:45:00'),
    },
    {
      id: randomUUID(),
      callId: aidCallIds.call004,
      studentId: 'student-015',
      status: ApplicationStatus.SUBMITTED,
      submittedAt: new Date('2026-12-06T10:20:00'),
    },

    {
      id: randomUUID(),
      callId: aidCallIds.call005,
      studentId: 'student-016',
      status: ApplicationStatus.SUBMITTED,
      submittedAt: new Date('2026-10-05T09:00:00'),
    },
    {
      id: randomUUID(),
      callId: aidCallIds.call005,
      studentId: 'student-017',
      status: ApplicationStatus.APPROVED,
      submittedAt: new Date('2026-10-06T10:00:00'),
    },

    {
      id: randomUUID(),
      callId: aidCallIds.call006,
      studentId: 'student-018',
      status: ApplicationStatus.APPROVED,
      submittedAt: new Date('2026-05-03T08:00:00'),
    },
    {
      id: randomUUID(),
      callId: aidCallIds.call006,
      studentId: 'student-019',
      status: ApplicationStatus.REJECTED,
      submittedAt: new Date('2026-05-05T14:00:00'),
    },

    {
      id: randomUUID(),
      callId: aidCallIds.call007,
      studentId: 'student-020',
      status: ApplicationStatus.APPROVED,
      submittedAt: new Date('2025-08-05T08:00:00'),
    },

    {
      id: randomUUID(),
      callId: aidCallIds.call008,
      studentId: 'student-021',
      status: ApplicationStatus.SUBMITTED,
      submittedAt: new Date('2026-12-04T09:00:00'),
    },
    {
      id: randomUUID(),
      callId: aidCallIds.call008,
      studentId: 'student-022',
      status: ApplicationStatus.CANCELLED,
      submittedAt: new Date('2026-12-05T11:00:00'),
    },

    {
      id: randomUUID(),
      callId: aidCallIds.call009,
      studentId: 'student-023',
      status: ApplicationStatus.SUBMITTED,
      submittedAt: new Date('2026-09-05T10:00:00'),
    },
    {
      id: randomUUID(),
      callId: aidCallIds.call009,
      studentId: 'student-024',
      status: ApplicationStatus.REJECTED,
      submittedAt: new Date('2026-09-07T15:00:00'),
    },

    {
      id: randomUUID(),
      callId: aidCallIds.call010,
      studentId: 'student-025',
      status: ApplicationStatus.SUBMITTED,
      submittedAt: new Date('2026-12-07T09:00:00'),
    },

    {
      id: randomUUID(),
      callId: aidCallIds.call011,
      studentId: 'student-026',
      status: ApplicationStatus.APPROVED,
      submittedAt: new Date('2025-08-15T10:00:00'),
    },
    {
      id: randomUUID(),
      callId: aidCallIds.call011,
      studentId: 'student-027',
      status: ApplicationStatus.REJECTED,
      submittedAt: new Date('2025-08-18T13:00:00'),
    },

    {
      id: randomUUID(),
      callId: aidCallIds.call012,
      studentId: 'student-028',
      status: ApplicationStatus.APPROVED,
      submittedAt: new Date('2026-01-15T09:00:00'),
    },
    {
      id: randomUUID(),
      callId: aidCallIds.call012,
      studentId: 'student-029',
      status: ApplicationStatus.APPROVED,
      submittedAt: new Date('2026-01-16T10:30:00'),
    },
    {
      id: randomUUID(),
      callId: aidCallIds.call012,
      studentId: 'student-030',
      status: ApplicationStatus.CANCELLED,
      submittedAt: new Date('2026-01-18T14:00:00'),
    },

    {
      id: randomUUID(),
      callId: aidCallIds.call013,
      studentId: 'student-031',
      status: ApplicationStatus.SUBMITTED,
      submittedAt: new Date('2026-12-06T09:00:00'),
    },
    {
      id: randomUUID(),
      callId: aidCallIds.call013,
      studentId: 'student-032',
      status: ApplicationStatus.SUBMITTED,
      submittedAt: new Date('2026-12-07T10:00:00'),
    },

    {
      id: randomUUID(),
      callId: aidCallIds.call014,
      studentId: 'student-033',
      status: ApplicationStatus.SUBMITTED,
      submittedAt: new Date('2026-12-07T11:00:00'),
    },

    {
      id: randomUUID(),
      callId: aidCallIds.call015,
      studentId: 'student-034',
      status: ApplicationStatus.APPROVED,
      submittedAt: new Date('2026-07-05T09:00:00'),
    },
    {
      id: randomUUID(),
      callId: aidCallIds.call015,
      studentId: 'student-035',
      status: ApplicationStatus.REJECTED,
      submittedAt: new Date('2026-07-08T14:00:00'),
    },

    {
      id: randomUUID(),
      callId: aidCallIds.call016,
      studentId: 'student-036',
      status: ApplicationStatus.APPROVED,
      submittedAt: new Date('2026-04-10T08:00:00'),
    },

    {
      id: randomUUID(),
      callId: aidCallIds.call018,
      studentId: 'student-037',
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
