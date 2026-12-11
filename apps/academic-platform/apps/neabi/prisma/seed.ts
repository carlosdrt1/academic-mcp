import { PrismaClient } from '../src/generated/prisma/client.js';
import {
  EventStatus,
  ProjectStatus,
  ProjectType,
} from '../src/generated/prisma/enums.js';
import { PrismaPg } from '@prisma/adapter-pg';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  const projectIds = {
    project1: crypto.randomUUID(),
    project2: crypto.randomUUID(),
    project3: crypto.randomUUID(),
    project4: crypto.randomUUID(),
    project5: crypto.randomUUID(),
    project6: crypto.randomUUID(),
    project7: crypto.randomUUID(),
  } as const;

  await prisma.event.deleteMany();
  await prisma.project.deleteMany();

  const projects = [
    {
      id: projectIds.project1,
      title: 'Educação Antirracista no Ambiente Escolar',
      description:
        'Projeto de formação e conscientização sobre relações étnico-raciais no ambiente educacional. Busca promover práticas pedagógicas antirracistas, combater o racismo estrutural e incentivar o respeito à diversidade.',
      type: ProjectType.EXTENSION,
      status: ProjectStatus.IN_PROGRESS,
      startDate: new Date('2026-02-01T08:00:00'),
      endDate: new Date('2026-12-15T18:00:00'),
    },
    {
      id: projectIds.project2,
      title: 'Memória e Identidade Afro-Brasileira no Ceará',
      description:
        'Projeto de pesquisa voltado ao levantamento e registro de manifestações culturais, memórias e trajetórias da população negra no Ceará, valorizando suas contribuições históricas, sociais e culturais.',
      type: ProjectType.RESEARCH,
      status: ProjectStatus.IN_PROGRESS,
      startDate: new Date('2026-03-01T08:00:00'),
      endDate: new Date('2027-02-28T18:00:00'),
    },
    {
      id: projectIds.project3,
      title: 'Cultura Indígena e Saberes Tradicionais',
      description:
        'Iniciativa dedicada ao estudo e à valorização dos povos indígenas, seus conhecimentos tradicionais, territorialidade, línguas e manifestações culturais, promovendo o diálogo entre saberes acadêmicos e populares.',
      type: ProjectType.TEACH,
      status: ProjectStatus.PLANNING,
      startDate: new Date('2027-02-01T08:00:00'),
      endDate: new Date('2027-06-30T18:00:00'),
    },
    {
      id: projectIds.project4,
      title: 'Semana da Consciência Negra',
      description:
        'Projeto integrado de ensino, pesquisa e extensão que organiza atividades culturais, oficinas, palestras, exposições e rodas de conversa em alusão ao Dia da Consciência Negra, valorizando a história e a cultura afro-brasileira.',
      type: ProjectType.INTEGRATED,
      status: ProjectStatus.PLANNING,
      startDate: new Date('2026-08-01T08:00:00'),
      endDate: new Date('2026-11-20T18:00:00'),
    },
    {
      id: projectIds.project5,
      title: 'Letramento Racial e Direitos Humanos',
      description:
        'Grupo de estudos voltado à compreensão do racismo, das desigualdades sociais, das políticas de ações afirmativas e dos direitos humanos, incentivando a formação crítica da comunidade acadêmica.',
      type: ProjectType.RESEARCH,
      status: ProjectStatus.COMPLETED,
      startDate: new Date('2025-03-01T08:00:00'),
      endDate: new Date('2025-11-30T18:00:00'),
    },
    {
      id: projectIds.project6,
      title: 'Vozes Quilombolas: Território, Cultura e Resistência',
      description:
        'Projeto de extensão que busca estabelecer diálogo com comunidades quilombolas, registrar suas histórias, valorizar suas manifestações culturais e discutir questões relacionadas ao território, à identidade e aos direitos sociais.',
      type: ProjectType.EXTENSION,
      status: ProjectStatus.IN_PROGRESS,
      startDate: new Date('2026-04-01T08:00:00'),
      endDate: new Date('2027-03-31T18:00:00'),
    },
    {
      id: projectIds.project7,
      title: 'Representatividade Negra na Ciência e Tecnologia',
      description:
        'Projeto que investiga e divulga as contribuições de pesquisadores e profissionais negros para a ciência e a tecnologia, incentivando a representatividade e o acesso de estudantes negros às carreiras científicas.',
      type: ProjectType.RESEARCH,
      status: ProjectStatus.SUSPENDED,
      startDate: new Date('2025-08-01T08:00:00'),
      endDate: new Date('2026-08-01T18:00:00'),
    },
  ];

  await prisma.project.createMany({
    data: projects,
  });

  const events = [
    {
      id: crypto.randomUUID(),
      projectId: projectIds.project1,
      title: 'Roda de Conversa: Racismo no Cotidiano Escolar',
      description:
        'Debate sobre manifestações de racismo no ambiente escolar, discriminação racial e estratégias de enfrentamento.',
      location: 'Auditório do IFCE',
      startDate: new Date('2026-02-20T14:00:00'),
      endDate: new Date('2026-02-20T17:00:00'),
      status: EventStatus.COMPLETED,
    },
    {
      id: crypto.randomUUID(),
      projectId: projectIds.project1,
      title: 'Oficina de Práticas Pedagógicas Antirracistas',
      description:
        'Oficina para docentes e estudantes sobre elaboração de atividades pedagógicas que contemplem a diversidade étnico-racial.',
      location: 'Sala de Formação do IFCE',
      startDate: new Date('2026-06-15T08:00:00'),
      endDate: new Date('2026-06-15T12:00:00'),
      status: EventStatus.COMPLETED,
    },
    {
      id: crypto.randomUUID(),
      projectId: projectIds.project2,
      title: 'Encontro de Pesquisa: Memória Negra Cearense',
      description:
        'Apresentação parcial dos resultados da pesquisa sobre a memória e a identidade afro-brasileira no Ceará.',
      location: 'Biblioteca do IFCE',
      startDate: new Date('2026-09-10T14:00:00'),
      endDate: new Date('2026-09-10T17:00:00'),
      status: EventStatus.PLANNED,
    },
    {
      id: crypto.randomUUID(),
      projectId: projectIds.project3,
      title: 'Círculo de Estudos: Povos Indígenas do Ceará',
      description:
        'Discussão sobre a história, a diversidade e os direitos dos povos indígenas presentes no território cearense.',
      location: 'Sala de Aula 05',
      startDate: new Date('2027-03-10T09:00:00'),
      endDate: new Date('2027-03-10T11:00:00'),
      status: EventStatus.PLANNED,
    },
    {
      id: crypto.randomUUID(),
      projectId: projectIds.project4,
      title: 'Abertura da Semana da Consciência Negra',
      description:
        'Cerimônia de abertura com apresentações culturais, exposição temática e palestra sobre a importância da valorização da identidade negra.',
      location: 'Pátio Central do IFCE',
      startDate: new Date('2026-11-16T08:00:00'),
      endDate: new Date('2026-11-16T12:00:00'),
      status: EventStatus.PLANNED,
    },
    {
      id: crypto.randomUUID(),
      projectId: projectIds.project4,
      title: 'Mostra Cultural Afro-Brasileira',
      description:
        'Exposição de manifestações artísticas, literatura, música, dança e produções culturais afro-brasileiras.',
      location: 'Hall de Entrada do IFCE',
      startDate: new Date('2026-11-18T14:00:00'),
      endDate: new Date('2026-11-18T18:00:00'),
      status: EventStatus.PLANNED,
    },
    {
      id: crypto.randomUUID(),
      projectId: projectIds.project4,
      title: 'Palestra: Consciência Negra e Igualdade Racial',
      description:
        'Discussão sobre o movimento negro, políticas de igualdade racial e os desafios contemporâneos no combate ao racismo.',
      location: 'Auditório do IFCE',
      startDate: new Date('2026-11-20T09:00:00'),
      endDate: new Date('2026-11-20T11:30:00'),
      status: EventStatus.PLANNED,
    },
    {
      id: crypto.randomUUID(),
      projectId: projectIds.project5,
      title: 'Grupo de Estudos: Letramento Racial',
      description:
        'Encontro para leitura e discussão de textos sobre relações raciais, privilégios, discriminação e equidade.',
      location: 'Biblioteca do IFCE',
      startDate: new Date('2025-05-12T14:00:00'),
      endDate: new Date('2025-05-12T16:00:00'),
      status: EventStatus.COMPLETED,
    },
    {
      id: crypto.randomUUID(),
      projectId: projectIds.project6,
      title: 'Visita Técnica a Comunidade Quilombola',
      description:
        'Atividade de diálogo e intercâmbio de conhecimentos com representantes de comunidade quilombola, respeitando suas tradições e seus saberes.',
      location: 'Comunidade Quilombola parceira',
      startDate: new Date('2026-07-25T08:00:00'),
      endDate: new Date('2026-07-25T17:00:00'),
      status: EventStatus.PENDING,
    },
    {
      id: crypto.randomUUID(),
      projectId: projectIds.project7,
      title: 'Seminário: Personalidades Negras na Ciência',
      description:
        'Apresentação de trajetórias de cientistas negros e debate sobre representatividade na produção científica.',
      location: 'Laboratório de Informática',
      startDate: new Date('2026-01-20T14:00:00'),
      endDate: new Date('2026-01-20T17:00:00'),
      status: EventStatus.CANCELLED,
    },
    {
      id: crypto.randomUUID(),
      projectId: null,
      title: 'Reunião Geral do NEABI',
      description:
        'Reunião de planejamento, avaliação das ações realizadas e definição das próximas atividades do núcleo.',
      location: 'Sala de Reuniões do IFCE',
      startDate: new Date('2026-12-10T14:00:00'),
      endDate: new Date('2026-12-10T16:00:00'),
      status: EventStatus.PLANNED,
    },
    {
      id: crypto.randomUUID(),
      projectId: null,
      title: 'Acolhimento de Novos Integrantes do NEABI',
      description:
        'Encontro de apresentação do núcleo, seus objetivos, suas linhas de atuação e possibilidades de participação da comunidade acadêmica.',
      location: 'Auditório do IFCE',
      startDate: new Date('2027-02-05T09:00:00'),
      endDate: new Date('2027-02-05T11:00:00'),
      status: EventStatus.PLANNED,
    },
  ];

  await prisma.event.createMany({
    data: events,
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
