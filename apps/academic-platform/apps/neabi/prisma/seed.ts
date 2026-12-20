import { PrismaClient } from '../src/generated/prisma/client.js';
import {
  EventStatus,
  ProjectStatus,
  ProjectType,
} from '../src/generated/prisma/enums.js';
import { PrismaPg } from '@prisma/adapter-pg';
import {
  EventUncheckedCreateInput,
  ProjectCreateInput,
} from '../src/generated/prisma/models.js';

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

  const projects: ProjectCreateInput[] = [
    {
      id: projectIds.project1,
      title: 'Antiracist Education and Ethnic-Racial Relations in Schools',
      description:
        'An educational initiative focused on training and raising awareness about ethnic-racial relations in educational environments. It aims to promote antiracist teaching practices, address structural racism, and encourage respect for cultural diversity.',
      type: ProjectType.EXTENSION,
      status: ProjectStatus.COMPLETED,
      startDate: new Date('2026-02-01T08:00:00'),
      endDate: new Date('2026-12-15T18:00:00'),
    },
    {
      id: projectIds.project2,
      title: 'Research Program on Afro-Brazilian Memory and Identity in Ceará',
      description:
        'A research initiative dedicated to documenting cultural expressions, collective memories, and historical experiences of the Black population in Ceará, highlighting its historical, social, and cultural contributions.',
      type: ProjectType.RESEARCH,
      status: ProjectStatus.IN_PROGRESS,
      startDate: new Date('2026-03-01T08:00:00'),
      endDate: new Date('2027-02-28T18:00:00'),
    },
    {
      id: projectIds.project3,
      title:
        'Indigenous Cultures and Traditional Knowledge: Educational Studies Program',
      description:
        'An educational initiative dedicated to studying and recognizing Indigenous peoples, their traditional knowledge, territorial identities, languages, and cultural expressions, promoting dialogue between academic and traditional knowledge.',
      type: ProjectType.TEACH,
      status: ProjectStatus.PLANNING,
      startDate: new Date('2027-02-01T08:00:00'),
      endDate: new Date('2027-06-30T18:00:00'),
    },
    {
      id: projectIds.project4,
      title:
        'Black Awareness Week: Integrated Teaching, Research and Extension Program',
      description:
        'An integrated academic initiative bringing together cultural activities, workshops, lectures, exhibitions, and discussion sessions in recognition of Black Awareness Day, promoting Afro-Brazilian history, culture, and identity.',
      type: ProjectType.INTEGRATED,
      status: ProjectStatus.COMPLETED,
      startDate: new Date('2026-08-01T08:00:00'),
      endDate: new Date('2026-11-20T18:00:00'),
    },
    {
      id: projectIds.project5,
      title: 'Racial Literacy and Human Rights Research Group',
      description:
        'A research initiative focused on understanding racism, social inequalities, affirmative action policies, and human rights, encouraging critical awareness and academic development within the community.',
      type: ProjectType.RESEARCH,
      status: ProjectStatus.COMPLETED,
      startDate: new Date('2025-03-01T08:00:00'),
      endDate: new Date('2025-11-30T18:00:00'),
    },
    {
      id: projectIds.project6,
      title: 'Quilombola Voices: Territory, Culture and Resistance',
      description:
        'An extension project designed to establish dialogue with Quilombola communities, document their histories, recognize their cultural expressions, and address issues related to territory, identity, and social rights.',
      type: ProjectType.EXTENSION,
      status: ProjectStatus.IN_PROGRESS,
      startDate: new Date('2026-04-01T08:00:00'),
      endDate: new Date('2027-03-31T18:00:00'),
    },
    {
      id: projectIds.project7,
      title: 'Black Representation in Science and Technology Research Program',
      description:
        'A research initiative investigating and promoting the contributions of Black researchers and professionals to science and technology, encouraging representation and access to scientific careers.',
      type: ProjectType.RESEARCH,
      status: ProjectStatus.SUSPENDED,
      startDate: new Date('2025-08-01T08:00:00'),
      endDate: new Date('2026-08-01T18:00:00'),
    },
    {
      id: crypto.randomUUID(),
      title: 'Community Education and Racial Equality Awareness Program',
      description:
        'An extension initiative promoting educational activities, community engagement, and awareness campaigns focused on racial equality, diversity, and human rights.',
      type: ProjectType.EXTENSION,
      status: ProjectStatus.CANCELLED,
      startDate: new Date('2026-05-01T08:00:00'),
      endDate: new Date('2026-10-30T18:00:00'),
    },
    {
      id: crypto.randomUUID(),
      title:
        'Digital Inclusion and Educational Accessibility Research Initiative',
      description:
        'A research initiative investigating digital accessibility, educational technologies, and strategies to reduce inequalities in access to digital resources.',
      type: ProjectType.RESEARCH,
      status: ProjectStatus.IN_PROGRESS,
      startDate: new Date('2026-08-01T08:00:00'),
      endDate: new Date('2027-07-30T18:00:00'),
    },
  ];

  await prisma.project.createMany({
    data: projects,
  });

  const events: EventUncheckedCreateInput[] = [
    {
      id: crypto.randomUUID(),
      projectId: projectIds.project1,
      title: 'Discussion Forum on Racism in Educational Environments',
      description:
        'An academic discussion addressing manifestations of racism in educational environments, racial discrimination, and strategies for prevention and intervention.',
      location: 'Main Auditorium',
      startDate: new Date('2026-02-20T14:00:00'),
      endDate: new Date('2026-02-20T17:00:00'),
      status: EventStatus.COMPLETED,
    },
    {
      id: crypto.randomUUID(),
      projectId: projectIds.project1,
      title: 'Workshop on Antiracist Teaching Practices',
      description:
        'A professional development workshop for educators and students on designing educational activities that recognize and incorporate ethnic-racial diversity.',
      location: 'Training Room',
      startDate: new Date('2026-06-15T08:00:00'),
      endDate: new Date('2026-06-15T12:00:00'),
      status: EventStatus.COMPLETED,
    },
    {
      id: crypto.randomUUID(),
      projectId: projectIds.project2,
      title: 'Research Seminar on Black Memory and Identity in Ceará',
      description:
        'An academic seminar presenting preliminary research findings on Afro-Brazilian memory, cultural identity, and historical contributions in Ceará.',
      location: 'Institutional Library',
      startDate: new Date('2026-09-10T14:00:00'),
      endDate: new Date('2026-09-10T17:00:00'),
      status: EventStatus.COMPLETED,
    },
    {
      id: crypto.randomUUID(),
      projectId: projectIds.project3,
      title: 'Study Group Meeting: Indigenous Peoples of Ceará',
      description:
        'An academic discussion addressing the history, cultural diversity, and rights of Indigenous peoples in Ceará.',
      location: 'Classroom 05',
      startDate: new Date('2027-03-10T09:00:00'),
      endDate: new Date('2027-03-10T11:00:00'),
      status: EventStatus.PLANNED,
    },
    {
      id: crypto.randomUUID(),
      projectId: projectIds.project4,
      title: 'Opening Ceremony of Black Awareness Week 2026',
      description:
        'Opening ceremony featuring cultural performances, thematic exhibitions, and a keynote lecture on the importance of recognizing and promoting Black identity.',
      location: 'Central Courtyard',
      startDate: new Date('2026-11-16T08:00:00'),
      endDate: new Date('2026-11-16T12:00:00'),
      status: EventStatus.COMPLETED,
    },
    {
      id: crypto.randomUUID(),
      projectId: projectIds.project4,
      title: 'Afro-Brazilian Cultural Exhibition 2026',
      description:
        'An exhibition showcasing Afro-Brazilian artistic expressions, literature, music, dance, and cultural productions.',
      location: 'Main Hall',
      startDate: new Date('2026-11-18T14:00:00'),
      endDate: new Date('2026-11-18T18:00:00'),
      status: EventStatus.COMPLETED,
    },
    {
      id: crypto.randomUUID(),
      projectId: projectIds.project4,
      title: 'Lecture Series: Black Awareness and Racial Equality',
      description:
        'An academic lecture addressing the Black movement, racial equality policies, and contemporary challenges in combating racism.',
      location: 'Main Auditorium',
      startDate: new Date('2026-11-20T09:00:00'),
      endDate: new Date('2026-11-20T11:30:00'),
      status: EventStatus.COMPLETED,
    },
    {
      id: crypto.randomUUID(),
      projectId: projectIds.project5,
      title: 'Academic Study Group: Racial Literacy and Social Equity',
      description:
        'A study session dedicated to reading and discussing academic texts on racial relations, social privilege, discrimination, and equity.',
      location: 'Institutional Library',
      startDate: new Date('2025-05-12T14:00:00'),
      endDate: new Date('2025-05-12T16:00:00'),
      status: EventStatus.COMPLETED,
    },
    {
      id: crypto.randomUUID(),
      projectId: projectIds.project6,
      title:
        'Community Outreach and Knowledge Exchange with Quilombola Communities',
      description:
        'An outreach activity promoting dialogue and knowledge exchange with members of a Quilombola community, recognizing their traditions, experiences, and traditional knowledge.',
      location: 'Partner Quilombola Community',
      startDate: new Date('2026-07-25T08:00:00'),
      endDate: new Date('2026-07-25T17:00:00'),
      status: EventStatus.COMPLETED,
    },
    {
      id: crypto.randomUUID(),
      projectId: projectIds.project7,
      title:
        'Academic Seminar: Black Scientists and Their Contributions to Science',
      description:
        'An academic seminar presenting the contributions and professional trajectories of Black scientists, followed by a discussion on representation in scientific research.',
      location: 'Computer Laboratory',
      startDate: new Date('2026-01-20T14:00:00'),
      endDate: new Date('2026-01-20T17:00:00'),
      status: EventStatus.CANCELLED,
    },
    {
      id: crypto.randomUUID(),
      title: 'General Planning and Coordination Meeting',
      description:
        'An institutional meeting dedicated to reviewing completed activities, evaluating ongoing initiatives, and defining the schedule and priorities for upcoming actions.',
      location: 'Meeting Room',
      startDate: new Date('2026-12-10T14:00:00'),
      endDate: new Date('2026-12-10T16:00:00'),
      status: EventStatus.COMPLETED,
    },
    {
      id: crypto.randomUUID(),
      title: 'Welcome and Orientation Meeting for New Members',
      description:
        'An introductory meeting presenting the research group, its objectives, areas of activity, ongoing initiatives, and opportunities for academic and community participation.',
      location: 'Main Auditorium',
      startDate: new Date('2027-02-05T09:00:00'),
      endDate: new Date('2027-02-05T11:00:00'),
      status: EventStatus.PLANNED,
    },
    {
      id: crypto.randomUUID(),
      projectId: projectIds.project2,
      title:
        'Research Workshop: Afro-Brazilian Cultural Heritage and Historical Documentation',
      description:
        'An ongoing research workshop involving document analysis, historical records, and discussions on Afro-Brazilian cultural heritage.',
      location: 'Research Center',
      startDate: new Date('2026-12-15T14:00:00'),
      endDate: new Date('2026-12-22T17:00:00'),
      status: EventStatus.IN_PROGRESS,
    },
    {
      id: crypto.randomUUID(),
      projectId: projectIds.project6,
      title: 'Community Engagement and Cultural Heritage Outreach Program',
      description:
        'A scheduled outreach activity involving community representatives and academic participants to discuss cultural preservation and social inclusion.',
      location: 'Community Cultural Center',
      startDate: new Date('2027-03-15T08:00:00'),
      endDate: new Date('2027-03-15T16:00:00'),
      status: EventStatus.PENDING,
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
