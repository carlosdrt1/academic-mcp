import {
  LoanStatus,
  PrismaClient,
  SolicitationStatus,
} from '../src/generated/prisma/client.js';
import type {
  LoanCreateManyInput,
  MaterialCreateManyInput,
  SolicitationCreateManyInput,
} from '../src/generated/prisma/models.js';
import { PrismaPg } from '@prisma/adapter-pg';
import dotenv from 'dotenv';

dotenv.config({
  path: 'apps/library/.env',
});

const connectionString = process.env.DATABASE_URL;

const adapter = new PrismaPg({ connectionString });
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
    material7: crypto.randomUUID(),
    material8: crypto.randomUUID(),
    material9: crypto.randomUUID(),
    material10: crypto.randomUUID(),
    material11: crypto.randomUUID(),
    material12: crypto.randomUUID(),
  } as const;

  const materials: MaterialCreateManyInput[] = [
    {
      id: materialIds.material1,
      title: 'Clean Code: A Handbook of Agile Software Craftsmanship',
      author: 'Robert C. Martin',
      category: 'Computer Science',
      type: 'Book',
      description:
        'A comprehensive guide to writing readable, maintainable, and efficient software through clean coding practices.',
      accessibleFormat: 'PRINTED',
      totalQuantity: 8,
      availableQuantity: 5,
    },
    {
      id: materialIds.material2,
      title: 'Introduction to Algorithms',
      author: 'Thomas H. Cormen',
      category: 'Computer Science',
      type: 'Book',
      description:
        'A comprehensive reference covering algorithm design, data structures, computational complexity, and algorithm analysis.',
      accessibleFormat: 'PRINTED',
      totalQuantity: 6,
      availableQuantity: 4,
    },
    {
      id: materialIds.material3,
      title: 'Inclusion and Accessibility in Education',
      author: 'Maria Teresa Eglér Mantoan',
      category: 'Education',
      type: 'Book',
      description:
        'A discussion of inclusive education, accessibility, educational diversity, and teaching practices.',
      accessibleFormat: 'DIGITAL',
      totalQuantity: 4,
      availableQuantity: 3,
    },
    {
      id: materialIds.material4,
      title: 'Academic Writing and Research Formatting Manual',
      author: 'Academic Publishing Committee',
      category: 'Research',
      type: 'Manual',
      description:
        'A practical manual covering academic writing, research organization, citations, references, and document formatting.',
      accessibleFormat: 'PDF',
      totalQuantity: 5,
      availableQuantity: 5,
    },
    {
      id: materialIds.material5,
      title: 'Computer Networks',
      author: 'Andrew S. Tanenbaum',
      category: 'Computer Science',
      type: 'Book',
      description:
        'An academic reference covering network architectures, communication protocols, distributed systems, and network security.',
      accessibleFormat: 'PRINTED',
      totalQuantity: 7,
      availableQuantity: 6,
    },
    {
      id: materialIds.material6,
      title: 'Accessible Reading and Digital Resources Guide',
      author: null,
      category: 'Accessibility',
      type: 'Guide',
      description:
        'A guide presenting accessible reading resources, assistive technologies, and alternative formats for educational materials.',
      accessibleFormat: 'BRAILLE',
      totalQuantity: 3,
      availableQuantity: 3,
    },
    {
      id: materialIds.material7,
      title: 'Database System Concepts',
      author: 'Abraham Silberschatz',
      category: 'Computer Science',
      type: 'Book',
      description:
        'A reference covering relational databases, SQL, database design, transaction management, and data storage.',
      accessibleFormat: 'PRINTED',
      totalQuantity: 5,
      availableQuantity: 3,
    },
    {
      id: materialIds.material8,
      title: 'Introduction to Artificial Intelligence',
      author: 'Stuart Russell and Peter Norvig',
      category: 'Artificial Intelligence',
      type: 'Book',
      description:
        'An introduction to artificial intelligence concepts, intelligent agents, machine learning, search algorithms, and knowledge representation.',
      accessibleFormat: 'DIGITAL',
      totalQuantity: 4,
      availableQuantity: 4,
    },
    {
      id: materialIds.material9,
      title: 'Fundamentals of Mathematics for Computing',
      author: 'Kenneth H. Rosen',
      category: 'Mathematics',
      type: 'Book',
      description:
        'A study resource covering discrete mathematics, logic, set theory, combinatorics, and graph theory for computing.',
      accessibleFormat: 'PRINTED',
      totalQuantity: 6,
      availableQuantity: 4,
    },
    {
      id: materialIds.material10,
      title: 'Introduction to Scientific Research Methods',
      author: 'John W. Creswell',
      category: 'Research',
      type: 'Book',
      description:
        'An academic resource covering research methodologies, study design, data collection, and qualitative and quantitative analysis.',
      accessibleFormat: 'DIGITAL',
      totalQuantity: 5,
      availableQuantity: 5,
    },
    {
      id: materialIds.material11,
      title: 'Web Development Fundamentals',
      author: 'Jon Duckett',
      category: 'Web Development',
      type: 'Book',
      description:
        'An introductory resource covering HTML, CSS, JavaScript, web page structure, and fundamental development practices.',
      accessibleFormat: 'PRINTED',
      totalQuantity: 8,
      availableQuantity: 5,
    },
    {
      id: materialIds.material12,
      title: 'Digital Accessibility Standards and Guidelines',
      author: 'Accessibility Research Group',
      category: 'Accessibility',
      type: 'Manual',
      description:
        'A technical manual presenting digital accessibility principles, inclusive interface design, and accessibility evaluation guidelines.',
      accessibleFormat: 'PDF',
      totalQuantity: 4,
      availableQuantity: 4,
    },
  ];

  await prisma.material.createMany({
    data: materials,
  });

  const loans: LoanCreateManyInput[] = [
    {
      id: crypto.randomUUID(),
      userId: '20231012001',
      materialId: materialIds.material1,
      loanDate: new Date('2026-12-10T09:00:00Z'),
      dueDate: new Date('2026-12-24T23:59:00Z'),
      status: LoanStatus.ACTIVE,
    },
    {
      id: crypto.randomUUID(),
      userId: '20231012002',
      materialId: materialIds.material1,
      loanDate: new Date('2026-12-12T10:00:00Z'),
      dueDate: new Date('2026-12-26T23:59:00Z'),
      status: LoanStatus.ACTIVE,
    },
    {
      id: crypto.randomUUID(),
      userId: '20231012003',
      materialId: materialIds.material1,
      loanDate: new Date('2026-12-15T14:00:00Z'),
      dueDate: new Date('2026-12-29T23:59:00Z'),
      status: LoanStatus.ACTIVE,
    },
    {
      id: crypto.randomUUID(),
      userId: '20231012004',
      materialId: materialIds.material2,
      loanDate: new Date('2026-12-08T09:30:00Z'),
      dueDate: new Date('2026-12-22T23:59:00Z'),
      status: LoanStatus.ACTIVE,
    },
    {
      id: crypto.randomUUID(),
      userId: '20231012005',
      materialId: materialIds.material2,
      loanDate: new Date('2026-12-14T11:00:00Z'),
      dueDate: new Date('2026-12-28T23:59:00Z'),
      status: LoanStatus.ACTIVE,
    },
    {
      id: crypto.randomUUID(),
      userId: '20231012006',
      materialId: materialIds.material3,
      loanDate: new Date('2026-12-16T08:00:00Z'),
      dueDate: new Date('2026-12-30T23:59:00Z'),
      status: LoanStatus.ACTIVE,
    },
    {
      id: crypto.randomUUID(),
      userId: '20231012007',
      materialId: materialIds.material5,
      loanDate: new Date('2026-12-11T13:00:00Z'),
      dueDate: new Date('2026-12-25T23:59:00Z'),
      status: LoanStatus.ACTIVE,
    },
    {
      id: crypto.randomUUID(),
      userId: '20231012008',
      materialId: materialIds.material7,
      loanDate: new Date('2026-12-13T10:00:00Z'),
      dueDate: new Date('2026-12-27T23:59:00Z'),
      status: LoanStatus.ACTIVE,
    },
    {
      id: crypto.randomUUID(),
      userId: '20231012009',
      materialId: materialIds.material9,
      loanDate: new Date('2026-12-09T15:00:00Z'),
      dueDate: new Date('2026-12-23T23:59:00Z'),
      status: LoanStatus.ACTIVE,
    },
    {
      id: crypto.randomUUID(),
      userId: '20231012010',
      materialId: materialIds.material11,
      loanDate: new Date('2026-12-17T09:00:00Z'),
      dueDate: new Date('2026-12-31T23:59:00Z'),
      status: LoanStatus.ACTIVE,
    },
    {
      id: crypto.randomUUID(),
      userId: '20231012011',
      materialId: materialIds.material11,
      loanDate: new Date('2026-12-18T10:00:00Z'),
      dueDate: new Date('2027-01-01T23:59:00Z'),
      status: LoanStatus.ACTIVE,
    },
    {
      id: crypto.randomUUID(),
      userId: '20231012012',
      materialId: materialIds.material1,
      loanDate: new Date('2026-11-10T09:00:00Z'),
      dueDate: new Date('2026-11-24T23:59:00Z'),
      status: LoanStatus.OVERDUE,
    },
    {
      id: crypto.randomUUID(),
      userId: '20231012013',
      materialId: materialIds.material5,
      loanDate: new Date('2026-11-20T10:00:00Z'),
      dueDate: new Date('2026-12-04T23:59:00Z'),
      status: LoanStatus.OVERDUE,
    },
    {
      id: crypto.randomUUID(),
      userId: '20231012014',
      materialId: materialIds.material7,
      loanDate: new Date('2026-11-15T14:00:00Z'),
      dueDate: new Date('2026-11-29T23:59:00Z'),
      status: LoanStatus.OVERDUE,
    },
    {
      id: crypto.randomUUID(),
      userId: '20231012015',
      materialId: materialIds.material9,
      loanDate: new Date('2026-11-25T08:00:00Z'),
      dueDate: new Date('2026-12-09T23:59:00Z'),
      status: LoanStatus.OVERDUE,
    },
    {
      id: crypto.randomUUID(),
      userId: '20231012016',
      materialId: materialIds.material3,
      loanDate: new Date('2026-10-01T09:00:00Z'),
      dueDate: new Date('2026-10-15T23:59:00Z'),
      returnedAt: new Date('2026-10-12T14:30:00Z'),
      status: LoanStatus.RETURNED,
    },
    {
      id: crypto.randomUUID(),
      userId: '20231012017',
      materialId: materialIds.material4,
      loanDate: new Date('2026-11-01T09:00:00Z'),
      dueDate: new Date('2026-11-15T23:59:00Z'),
      returnedAt: new Date('2026-11-12T16:00:00Z'),
      status: LoanStatus.RETURNED,
    },
    {
      id: crypto.randomUUID(),
      userId: '20231012018',
      materialId: materialIds.material11,
      loanDate: new Date('2026-10-20T10:00:00Z'),
      dueDate: new Date('2026-11-03T23:59:00Z'),
      returnedAt: new Date('2026-11-05T11:00:00Z'),
      status: LoanStatus.RETURNED,
    },
    {
      id: crypto.randomUUID(),
      userId: '20231012019',
      materialId: materialIds.material2,
      loanDate: new Date('2026-09-10T08:00:00Z'),
      dueDate: new Date('2026-09-24T23:59:00Z'),
      returnedAt: new Date('2026-09-20T15:00:00Z'),
      status: LoanStatus.RETURNED,
    },
    {
      id: crypto.randomUUID(),
      userId: '20231012020',
      materialId: materialIds.material8,
      loanDate: new Date('2026-12-05T09:00:00Z'),
      dueDate: new Date('2026-12-19T23:59:00Z'),
      status: LoanStatus.CANCELLED,
    },
    {
      id: crypto.randomUUID(),
      userId: '20231012021',
      materialId: materialIds.material10,
      loanDate: new Date('2026-12-06T10:00:00Z'),
      dueDate: new Date('2026-12-20T23:59:00Z'),
      status: LoanStatus.CANCELLED,
    },
  ];

  await prisma.loan.createMany({
    data: loans,
  });

  const solicitations: SolicitationCreateManyInput[] = [
    {
      id: crypto.randomUUID(),
      title: 'Acquisition of Software Engineering and Programming Books',
      description:
        'Request for additional software engineering, programming, and software architecture titles to support academic activities and independent study.',
      requestingSector: 'Computer Science Department',
      requesterId: 'staff-001',
      status: SolicitationStatus.OPEN,
    },
    {
      id: crypto.randomUUID(),
      title: 'Expansion of Accessible Digital Learning Materials',
      description:
        'Request to expand the availability of accessible digital resources, including screen-reader-compatible documents and alternative reading formats.',
      requestingSector: 'Accessibility Support Center',
      requesterId: 'staff-002',
      status: SolicitationStatus.UNDER_REVIEW,
    },
    {
      id: crypto.randomUUID(),
      title: 'Replacement of Algorithms and Data Structures Textbooks',
      description:
        'Request for replacement copies of frequently borrowed textbooks to improve collection availability and meet student demand.',
      requestingSector: 'Computer Science Department',
      requesterId: 'staff-003',
      status: SolicitationStatus.FULFILLED,
    },
    {
      id: crypto.randomUUID(),
      title: 'Acquisition of Contemporary Literature and Fiction',
      description:
        'Request for contemporary literary works, novels, short stories, and international literature to diversify the library collection.',
      requestingSector: 'Humanities Department',
      requesterId: 'staff-004',
      status: SolicitationStatus.REJECTED,
    },
    {
      id: crypto.randomUUID(),
      title: 'Improvement of Reading and Collaborative Study Areas',
      description:
        'Request for an assessment of the reading environment and improvements to study spaces, furniture, lighting, and collaborative learning facilities.',
      requestingSector: 'Student Representation',
      requesterId: '20231012007',
      status: SolicitationStatus.CANCELLED,
    },
    {
      id: crypto.randomUUID(),
      title:
        'Acquisition of Artificial Intelligence and Machine Learning References',
      description:
        'Request for updated academic publications covering artificial intelligence, machine learning, neural networks, and data science.',
      requestingSector: 'Computer Science Department',
      requesterId: 'staff-005',
      status: SolicitationStatus.OPEN,
    },
    {
      id: crypto.randomUUID(),
      title: 'Availability of Research Methodology Resources',
      description:
        'Request for additional books and digital publications covering scientific research methods, academic writing, and research development.',
      requestingSector: 'Research Coordination',
      requesterId: 'staff-006',
      status: SolicitationStatus.UNDER_REVIEW,
    },
    {
      id: crypto.randomUUID(),
      title: 'Acquisition of Digital Accessibility Manuals',
      description:
        'Request for technical manuals and educational resources covering digital accessibility, inclusive design, and assistive technologies.',
      requestingSector: 'Accessibility Support Center',
      requesterId: 'staff-007',
      status: SolicitationStatus.FULFILLED,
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
