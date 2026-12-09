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

if (!connectionString) {
  throw new Error('DATABASE_URL não foi definida em apps/library/.env.');
}

const adapter = new PrismaPg({
  connectionString,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.loan.deleteMany();
  await prisma.solicitation.deleteMany();
  await prisma.material.deleteMany();

  const materials = [
    {
      id: 'a1000000-0000-4000-8000-000000000001',
      title: 'Introdução à Programação',
      author: 'Robert C. Martin',
      category: 'Tecnologia',
      type: 'Livro',
      description:
        'Material introdutório sobre fundamentos de programação e boas práticas.',
      accessibleFormat: 'IMPRESSO',
      totalQuantity: 8,
      availableQuantity: 5,
      campusId: 'acopiara',
    },
    {
      id: 'a1000000-0000-4000-8000-000000000002',
      title: 'Algoritmos e Estruturas de Dados',
      author: 'Thomas H. Cormen',
      category: 'Tecnologia',
      type: 'Livro',
      description:
        'Referência para estudo de algoritmos, estruturas de dados e análise de complexidade.',
      accessibleFormat: 'IMPRESSO',
      totalQuantity: 5,
      availableQuantity: 4,
      campusId: 'acopiara',
    },
    {
      id: 'a1000000-0000-4000-8000-000000000003',
      title: 'Acessibilidade na Educação',
      author: 'Maria Teresa Eglér Mantoan',
      category: 'Educação',
      type: 'Livro',
      description:
        'Discussões sobre inclusão, acessibilidade e práticas educacionais.',
      accessibleFormat: 'DIGITAL',
      totalQuantity: 4,
      availableQuantity: 4,
      campusId: 'acopiara',
    },
    {
      id: 'a1000000-0000-4000-8000-000000000004',
      title: 'Manual de Normalização Acadêmica',
      author: 'Biblioteca IFCE',
      category: 'Pesquisa',
      type: 'Manual',
      description:
        'Orientações para elaboração e formatação de trabalhos acadêmicos.',
      accessibleFormat: 'PDF',
      totalQuantity: 3,
      availableQuantity: 3,
      campusId: 'acopiara',
    },
    {
      id: 'a1000000-0000-4000-8000-000000000005',
      title: 'Fundamentos de Redes de Computadores',
      author: 'Andrew S. Tanenbaum',
      category: 'Tecnologia',
      type: 'Livro',
      description:
        'Material de referência sobre redes, protocolos e arquitetura de comunicação.',
      accessibleFormat: 'IMPRESSO',
      totalQuantity: 6,
      availableQuantity: 6,
      campusId: 'acopiara',
    },
    {
      id: 'a1000000-0000-4000-8000-000000000006',
      title: 'Guia de Leitura Acessível',
      author: null,
      category: 'Acessibilidade',
      type: 'Guia',
      description:
        'Guia com informações sobre recursos e formatos acessíveis disponíveis na biblioteca.',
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
      id: 'b2000000-0000-4000-8000-000000000001',
      userId: 'student-001',
      materialId: 'a1000000-0000-4000-8000-000000000001',
      loanDate: new Date('2026-12-01T09:00:00.000Z'),
      dueDate: new Date('2026-12-15T23:59:00.000Z'),
      status: LoanStatus.ACTIVE,
      campusId: 'acopiara',
    },
    {
      id: 'b2000000-0000-4000-8000-000000000002',
      userId: 'student-002',
      materialId: 'a1000000-0000-4000-8000-000000000001',
      loanDate: new Date('2026-12-02T10:00:00.000Z'),
      dueDate: new Date('2026-12-16T23:59:00.000Z'),
      status: LoanStatus.ACTIVE,
      campusId: 'acopiara',
    },
    {
      id: 'b2000000-0000-4000-8000-000000000003',
      userId: 'student-003',
      materialId: 'a1000000-0000-4000-8000-000000000001',
      loanDate: new Date('2026-11-10T09:00:00.000Z'),
      dueDate: new Date('2026-11-20T23:59:00.000Z'),
      status: LoanStatus.OVERDUE,
      campusId: 'acopiara',
    },
    {
      id: 'b2000000-0000-4000-8000-000000000004',
      userId: 'student-004',
      materialId: 'a1000000-0000-4000-8000-000000000002',
      loanDate: new Date('2026-12-03T13:00:00.000Z'),
      dueDate: new Date('2026-12-17T23:59:00.000Z'),
      status: LoanStatus.ACTIVE,
      campusId: 'acopiara',
    },
    {
      id: 'b2000000-0000-4000-8000-000000000005',
      userId: 'student-005',
      materialId: 'a1000000-0000-4000-8000-000000000003',
      loanDate: new Date('2026-10-01T09:00:00.000Z'),
      dueDate: new Date('2026-10-15T23:59:00.000Z'),
      returnedAt: new Date('2026-10-12T14:30:00.000Z'),
      status: LoanStatus.RETURNED,
      campusId: 'acopiara',
    },
    {
      id: 'b2000000-0000-4000-8000-000000000006',
      userId: 'student-006',
      materialId: 'a1000000-0000-4000-8000-000000000004',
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
      id: 'c3000000-0000-4000-8000-000000000001',
      title: 'Aquisição de livros de programação',
      description:
        'Solicitação de novos títulos de programação para atender às disciplinas dos cursos de tecnologia.',
      requestingSector: 'Coordenação de Informática',
      requesterId: 'staff-001',
      status: SolicitationStatus.OPEN,
      campusId: 'acopiara',
    },
    {
      id: 'c3000000-0000-4000-8000-000000000002',
      title: 'Disponibilização de materiais em PDF',
      description:
        'Solicitação para ampliar a quantidade de materiais digitais acessíveis aos estudantes.',
      requestingSector: 'NAPNE',
      requesterId: 'staff-002',
      status: SolicitationStatus.UNDER_REVIEW,
      campusId: 'acopiara',
    },
    {
      id: 'c3000000-0000-4000-8000-000000000003',
      title: 'Reposição de exemplares de algoritmos',
      description:
        'Solicitação de reposição de exemplares para atender à demanda de empréstimos.',
      requestingSector: 'Coordenação de Informática',
      requesterId: 'staff-003',
      status: SolicitationStatus.FULFILLED,
      campusId: 'acopiara',
    },
    {
      id: 'c3000000-0000-4000-8000-000000000004',
      title: 'Aquisição de livros de literatura',
      description:
        'Solicitação de aquisição de obras literárias para o acervo da biblioteca.',
      requestingSector: 'Coordenação de Ensino',
      requesterId: 'staff-004',
      status: SolicitationStatus.REJECTED,
      campusId: 'acopiara',
    },
    {
      id: 'c3000000-0000-4000-8000-000000000005',
      title: 'Adequação do espaço de leitura',
      description:
        'Solicitação de avaliação e melhoria do espaço destinado à leitura e estudo.',
      requestingSector: 'Representação Estudantil',
      requesterId: 'student-007',
      status: SolicitationStatus.CANCELLED,
      campusId: 'acopiara',
    },
  ];

  await prisma.solicitation.createMany({
    data: solicitations,
  });

  console.info('Seed da Library API executado com sucesso.');
}

main()
  .catch((error) => {
    console.error('Erro ao executar seed da Library API:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
