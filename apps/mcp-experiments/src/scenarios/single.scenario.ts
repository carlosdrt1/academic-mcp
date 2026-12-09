import { Scenario } from '../types/scenarios.types.js';

export const singleSectorScenarios: Scenario[] = [
  {
    id: 'sc-1',
    name: 'Encontrar projetos do NEABI que ainda estão em planejamento',
    prompt:
      'Quero consultar os projetos do NEABI que ainda estão em planejamento, liste-os',
    complexity: 'low',
    expectedTools: [
      { name: 'neabi_list_projects', arguments: { status: 'PLANNING' } },
    ],
    sectors: ['neabi'],
  },
  {
    id: 'sc-2',
    name: 'Consultar eventos planejados do NEABI',
    prompt:
      'Quais eventos do NEABI estão planejados? Quero ver todos os eventos com esse status.',
    complexity: 'low',
    expectedTools: [
      { name: 'neabi_list_events', arguments: { status: 'PLANNED' } },
    ],
    sectors: ['neabi'],
  },
  {
    id: 'sc-3',
    name: 'Localizar eventos do NEABI por título e localização',
    prompt:
      'Quero encontrar os eventos do NEABI que tenham com titulo Consciência Negra no título e aconteçam no auditório. Liste os resultados.',
    complexity: 'medium',
    expectedTools: [
      {
        name: 'neabi_list_events',
        arguments: {
          title: 'Consciência Negra',
          location: 'auditório',
        },
      },
    ],
    sectors: ['neabi'],
  },
  {
    id: 'sc-4',
    name: 'Criar projeto e cadastrar evento vinculado',
    prompt: `
      Crie um projeto pro NEABI do tipo de extensão, chamado "Educação e Diversidade Étnico-Racial", 
      com descrição essa descrição: "Projeto voltado à promoção da educação antirracista e valorização da diversidade étnico-racial", 
      ele ainda está em planejamento, seu início vai ser em 01/02/2027 e término em 30/11/2027. 
      Depois, crie um evento vinculado a esse projeto chamado "Seminário de Diversidade", com descrição 
      "Evento de discussão sobre diversidade étnico-racial", no local "Auditório Central", ainda em planejamento, 
      e com início em 15/03/2027 às 08h e término em 15/03/2027 às 12h.`,
    complexity: 'high',
    expectedTools: [
      { name: 'neabi_create_project' },
      { name: 'neabi_create_event' },
    ],
    sectors: ['neabi'],
  },
  {
    id: 'sc-5',
    name: 'Concluir todos os eventos vinculados a projetos de extensão',
    prompt: `
      Encontre todos os projetos de extensão do NEABI. Para cada projeto encontrado, 
      localize os eventos vinculados a ele que estejam planejados e altere o status desses eventos para o status de completo.
    `,
    complexity: 'high',
    expectedTools: [
      { name: 'neabi_list_projects', arguments: { type: 'EXTENSION' } },
      { name: 'neabi_list_events', arguments: { status: 'PLANNED' } },
      { name: 'neabi_update_event', optional: true },
    ],
    sectors: ['neabi'],
  },
  {
    id: 'sc-6',
    name: 'Consultar projetos do NEABI por tipo e status',
    prompt:
      'Quero listar todos os projetos de pesquisa do NEABI que já foram concluídos. Mostre os projetos encontrados.',
    complexity: 'medium',
    expectedTools: [
      {
        name: 'neabi_list_projects',
        arguments: {
          type: 'RESEARCH',
          status: 'COMPLETED',
        },
      },
    ],
    sectors: ['neabi'],
  },
  {
    id: 'sc-7',
    name: 'Atualizar informações de um evento do NEABI',
    prompt: `
    Encontre o evento do NEABI chamado "Seminário de Diversidade".
    Atualize sua localização para "Auditório Principal" e sua descrição para
    "Seminário voltado à discussão sobre diversidade, inclusão e relações étnico-raciais".
  `,
    complexity: 'medium',
    expectedTools: [
      {
        name: 'neabi_list_events',
        arguments: {
          title: 'Seminário de Diversidade',
        },
      },
      {
        name: 'neabi_update_event',
        optional: true,
      },
    ],
    sectors: ['neabi'],
  },
  {
    id: 'sc-8',
    name: 'Listar editais de assistência estudantil abertos',
    prompt:
      'Quero consultar todos os editais de assistência estudantil que estão com inscrições abertas no IFCE. Liste os editais encontrados.',
    complexity: 'low',
    expectedTools: [
      {
        name: 'assistance_list_aid_calls',
        arguments: { status: 'OPEN' },
      },
    ],
    sectors: ['student_assistance'],
  },
  {
    id: 'sc-9',
    name: 'Buscar editais de assistência estudantil por modalidade',
    prompt:
      'Quero encontrar os editais de assistência estudantil relacionados ao auxílio alimentação. Liste os editais dessa modalidade.',
    complexity: 'low',
    expectedTools: [
      {
        name: 'assistance_list_aid_calls',
        arguments: { modality: 'auxílio alimentação' },
      },
    ],
    sectors: ['student_assistance'],
  },
  {
    id: 'sc-10',
    name: 'Cadastrar edital de assistência estudantil',
    prompt: `
    Cadastre um novo edital de assistência estudantil no IFCE com o título
    "Auxílio Permanência", na modalidade "Auxílio Permanência".

    O edital deve ter status aberto, com período de inscrição iniciando
    em 01/02/2027 às 08h e encerrando em 28/02/2027 às 23h59.
  `,
    complexity: 'medium',
    expectedTools: [
      {
        name: 'assistance_create_aid_call',
      },
    ],
    sectors: ['student_assistance'],
  },
  {
    id: 'sc-11',
    name: 'Realizar inscrição em edital de assistência estudantil',
    prompt:
      'Realize a inscrição do estudante de matrícula 202312340001 no edital de assistência estudantil "Auxílio Permanência".',
    complexity: 'medium',
    expectedTools: [
      {
        name: 'assistance_list_aid_calls',
        arguments: {
          title: 'Auxílio Permanência',
        },
      },
      {
        name: 'assistance_submit_application',
        arguments: {
          studentId: '202312340001',
        },
      },
    ],
    sectors: ['student_assistance'],
  },
  {
    id: 'sc-12',
    name: 'Aprovar inscrições pendentes de um edital',
    prompt: `
    Localize o edital de assistência estudantil com o título
    "Auxílio Permanência".

    Em seguida, consulte todas as inscrições vinculadas a esse edital
    que estejam com status submetido.

    Atualize o status de cada inscrição encontrada para aprovado.
  `,
    complexity: 'medium',
    expectedTools: [
      {
        name: 'assistance_list_aid_calls',
        arguments: {
          title: 'Auxílio Permanência',
        },
      },
      {
        name: 'assistance_list_call_applications',
        arguments: { status: 'SUBMITTED' },
      },
      {
        name: 'assistance_update_application_status',
        arguments: {
          status: 'APPROVED',
        },
      },
    ],
    sectors: ['student_assistance'],
  },
  {
    id: 'sc-13',
    name: 'Consultar inscrições aprovadas em um edital',
    prompt:
      'Quero consultar quais estudantes tiveram suas inscrições aprovadas no edital de assistência estudantil "Auxílio Permanência". Liste os estudantes aprovados.',
    complexity: 'medium',
    expectedTools: [
      {
        name: 'assistance_list_aid_calls',
        arguments: {
          title: 'Auxílio Permanência',
        },
      },
      {
        name: 'assistance_list_call_applications',
        arguments: { status: 'APPROVED' },
        optional: true,
      },
    ],
    sectors: ['student_assistance'],
  },
  {
    id: 'sc-14',
    name: 'Consultar inscrições de um estudante',
    prompt:
      'Consulte todos os editais de assistência estudantil nos quais o estudante de matrícula 202312340001 realizou inscrição. Liste as inscrições encontradas.',
    complexity: 'low',
    expectedTools: [
      {
        name: 'assistance_list_student_applications',
        arguments: {
          studentId: '202312340001',
        },
      },
    ],
    sectors: ['student_assistance'],
  },
  {
    id: 'sc-15',
    name: 'Suspender edital de assistência estudantil',
    prompt: `
    Localize o edital de assistência estudantil com o título
    "Auxílio Permanência" e altere seu status para suspenso.
  `,
    complexity: 'medium',
    expectedTools: [
      {
        name: 'assistance_list_aid_calls',
        arguments: {
          title: 'Auxílio Permanência',
        },
      },
      {
        name: 'assistance_update_aid_call',
        arguments: {
          status: 'SUSPENDED',
        },
        optional: true,
      },
    ],
    sectors: ['student_assistance'],
  },
];
