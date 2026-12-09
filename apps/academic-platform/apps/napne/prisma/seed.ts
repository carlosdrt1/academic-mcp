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

if (!connectionString) {
  throw new Error('DATABASE_URL não foi definida em apps/napne/.env.');
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

async function main() {
  // Limpa na ordem necessária para respeitar as chaves estrangeiras.
  await prisma.followUp.deleteMany();
  await prisma.request.deleteMany();
  await prisma.assistiveTechnology.deleteMany();

  const technologies = [
    {
      id: 'a1000000-0000-4000-8000-000000000001',
      name: 'Leitor de tela',
      description: 'Software de leitura de conteúdo exibido na tela.',
      type: 'SCREEN_READER',
      quantity: 10,
      availableQuantity: 8,
      status: TechnologyStatus.AVAILABLE,
      campusId: 'acopiara',
    },
    {
      id: 'a1000000-0000-4000-8000-000000000002',
      name: 'Teclado ampliado',
      description: 'Teclado com teclas ampliadas para facilitar a identificação e o uso.',
      type: 'ADAPTED_KEYBOARD',
      quantity: 4,
      availableQuantity: 2,
      status: TechnologyStatus.IN_USE,
      campusId: 'acopiara',
    },
    {
      id: 'a1000000-0000-4000-8000-000000000003',
      name: 'Ampliador eletrônico',
      description: 'Equipamento para ampliação de textos e outros materiais impressos.',
      type: 'SCREEN_MAGNIFIER',
      quantity: 2,
      availableQuantity: 0,
      status: TechnologyStatus.UNDER_MAINTENANCE,
      campusId: 'acopiara',
    },
    {
      id: 'a1000000-0000-4000-8000-000000000004',
      name: 'Mouse adaptado',
      description: 'Dispositivo apontador adaptado para diferentes formas de interação.',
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
      id: 'b2000000-0000-4000-8000-000000000001',
      title: 'Disponibilização de leitor de tela',
      description: 'Solicitação de recurso de leitura de tela para apoiar o acesso aos materiais digitais.',
      category: 'SOFTWARE_ACESSIVEL',
      priority: RequestPriority.HIGH,
      status: RequestStatus.OPEN,
      campusId: 'acopiara',
      requesterId: 'student-001',
      technologyId: 'a1000000-0000-4000-8000-000000000001',
    },
    {
      id: 'b2000000-0000-4000-8000-000000000002',
      title: 'Avaliação de recurso de ampliação',
      description: 'Demanda para avaliar a disponibilidade de recurso de ampliação de materiais.',
      category: 'RECURSO_DE_AMPLIACAO',
      priority: RequestPriority.MEDIUM,
      status: RequestStatus.UNDER_REVIEW,
      campusId: 'acopiara',
      requesterId: 'staff-001',
      technologyId: 'a1000000-0000-4000-8000-000000000003',
    },
    {
      id: 'b2000000-0000-4000-8000-000000000003',
      title: 'Acompanhamento de uso de teclado adaptado',
      description: 'Registro de acompanhamento operacional do uso de tecnologia assistiva.',
      category: 'ACOMPANHAMENTO_DE_USO',
      priority: RequestPriority.LOW,
      status: RequestStatus.IN_PROGRESS,
      campusId: 'acopiara',
      requesterId: 'staff-002',
      technologyId: 'a1000000-0000-4000-8000-000000000002',
    },
  ];

  await prisma.request.createMany({ data: requests });

  await prisma.followUp.createMany({
    data: [
      {
        id: 'c3000000-0000-4000-8000-000000000001',
        description: 'Demanda recebida e encaminhada para avaliação da equipe responsável.',
        outcome: 'Avaliação inicial agendada.',
        date: new Date('2026-12-02T13:00:00.000Z'),
        responsibleId: 'staff-001',
        status: 'SCHEDULED',
        requestId: 'b2000000-0000-4000-8000-000000000001',
      },
      {
        id: 'c3000000-0000-4000-8000-000000000002',
        description: 'Verificação da disponibilidade do equipamento no campus.',
        outcome: 'Equipamento encaminhado para manutenção.',
        date: new Date('2026-12-03T14:30:00.000Z'),
        responsibleId: 'staff-002',
        status: 'RECORDED',
        requestId: 'b2000000-0000-4000-8000-000000000002',
      },
      {
        id: 'c3000000-0000-4000-8000-000000000003',
        description: 'Registro de acompanhamento do uso do recurso disponibilizado.',
        outcome: 'Acompanhamento continuará conforme necessidade operacional.',
        date: new Date('2026-12-04T10:00:00.000Z'),
        responsibleId: 'staff-003',
        status: 'RECORDED',
        requestId: 'b2000000-0000-4000-8000-000000000003',
      },
    ],
  });

  console.info('Seed da NAPNE API executado com sucesso.');
}

main()
  .catch((error) => {
    console.error('Erro ao executar seed da NAPNE API:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
