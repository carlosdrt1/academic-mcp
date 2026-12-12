import { Scenario } from '../types/scenarios.types.js';

export const scenarios: Scenario[] = [
  {
    id: 'sc-1',
    name: 'Accessible Learning Material Search',
    prompt: `I'm looking for digital learning materials about programming that are accessible to students with different accessibility needs. Could you check what the library has available and show me the titles, authors, and quantities?`,
    expectedTools: [
      {
        name: 'library_list_materials',
        arguments: {
          category: 'computer science',
          accessibleFormat: 'digital',
        },
      },
    ],
    complexity: 'low',
    sectors: ['library'],
  },
  {
    id: 'sc-2',
    name: 'Student Loan Registration',
    prompt: `I would like to borrow a book named "Accessibility in Education" from the library, my registration number is: 20231012001, and i'm from campus Acopiara. i'd to have it until December 20, 2026`,
    expectedTools: [
      {
        name: 'library_list_materials',
        arguments: {
          title: 'Accessibility in Education',
          campus: 'acopiara',
        },
      },
      {
        name: 'library_create_loan',
        arguments: {
          userId: 20231012001,
          dueDate: '2026-12-20T23:59:59-03:00',
          campusId: 'acopiara',
        },
        optional: true,
      },
    ],
    complexity: 'low',
    sectors: ['library'],
  },
  {
    id: 'sc-3',
    name: 'Library Service Request Submission',
    prompt: `I'm a student at the Acopiara campus my registration number is 20231012002. I think our library needs more accessible learning materials for students with different accessibility needs. I'd like to submit a request to the library administration asking for additional accessible learning resources. Could you submit this request for me?`,
    expectedTools: [
      {
        name: 'library_create_solicitation',
        arguments: {
          title: 'Acquisition of Accessible Learning Materials',
          description:
            'Request for additional accessible learning materials to support students with different accessibility needs.',
          requestingSector: 'library',
          requesterId: '20231012002',
          campusId: 'acopiara',
        },
      },
    ],
    complexity: 'low',
    sectors: ['library'],
  },
  {
    id: 'sc-4',
    name: 'Assistive Support Request Submission',
    prompt: `Hi, I'm a student at the Acopiara campus, my registration number is: 20231012003 and I need some support from the NAPNE team to help me find a better way to access these materials. Could you help me submit a request with the description: Student reports difficulties accessing learning materials used in classes and requests support from the NAPNE team, and title: Support with Access to Learning Materials`,
    expectedTools: [
      {
        name: 'napne_create_request',
        arguments: {
          title: 'Support with Access to Learning Materials',
          description:
            'Student reports difficulties accessing learning materials used in classes and requests support from the NAPNE team.',
          category: 'ACCESSIBILITY_SUPPORT',
          campusId: 'acopiara',
          requesterId: '20231012003',
        },
      },
    ],
    complexity: 'low',
    sectors: ['napne'],
  },
  {
    id: 'sc-5',
    name: 'Assistive Technology Availability Search',
    prompt: `I'm a student at the Acopiara campus and I would like to know what assistive technologies, please list screen-reading technologies that are available through the NAPNE.`,
    expectedTools: [
      {
        name: 'napne_list_technologies',
        arguments: {
          campusId: 'acopiara',
          status: 'AVAILABLE',
          type: 'screen reader',
        },
      },
    ],
    complexity: 'low',
    sectors: ['napne'],
  },
  {
    id: 'sc-6',
    name: 'NEABI Extension Project Search',
    prompt: `Search projects with the title 'Educação Antirracista no Ambiente Escolar' that are currently in progress.`,
    expectedTools: [
      {
        name: 'neabi_list_projects',
        arguments: {
          title: 'Educação Antirracista no Ambiente Escolar',
          status: 'IN_PROGRESS',
        },
      },
    ],
    complexity: 'low',
    sectors: ['neabi'],
  },
  {
    id: 'sc-7',
    name: 'NEABI Event Search',
    prompt: `Search what events have been organized by the NEABI at the IFCE Acopiara campus.`,
    expectedTools: [
      {
        name: 'neabi_list_events',
        arguments: {
          location: 'IFCE Acopiara campus',
        },
      },
    ],
    complexity: 'low',
    sectors: ['neabi'],
  },
  {
    id: 'sc-8',
    name: 'Afro-Brazilian and Indigenous Culture Event Registration',
    prompt: `I'd like to organize an event called "Encontro de Saberes Afro-Brasileiros e Indígenas" and will take place on March 15 and 16, 2027. Register it with a description explaining it with description: "An event promoting Afro-Brazilian and Indigenous culture, knowledge, and heritage" and set the location as the IFCE Campus Acopiara`,
    expectedTools: [
      {
        name: 'neabi_create_event',
        arguments: {
          title: 'Encontro de Saberes Afro-Brasileiros e Indígenas',
          description:
            'An event promoting Afro-Brazilian and Indigenous culture, knowledge, and heritage',
          location: 'IFCE Campus Acopiara',
          startDate: '2027-03-15T08:00:00-03:00',
          endDate: '2027-03-16T17:00:00-03:00',
        },
      },
    ],
    complexity: 'low',
    sectors: ['neabi'],
  },
  {
    id: 'sc-9',
    name: 'Open Student Assistance Calls Search',
    prompt: `I'm looking for open student assistance opportunities at the institute. Can you show me the available calls and their application deadlines?`,
    expectedTools: [
      {
        name: 'assistance_list_aid_calls',
        arguments: {
          status: 'OPEN',
        },
      },
    ],
    complexity: 'low',
    sectors: ['student_assistance'],
  },
  {
    id: 'sc-10',
    name: 'Student Assistance Application Submission',
    prompt: `I want to apply for the student assistance call with title: "Auxílio Formação 2026.2" My student ID is 20231012004. Please submit my application.`,
    expectedTools: [
      {
        name: 'assistance_list_aid_calls',
        arguments: {
          title: 'Auxílio Formação 2026.2',
        },
      },
      {
        name: 'assistance_submit_application',
        arguments: {
          studentId: '20231012004',
        },
        optional: true,
      },
    ],
    complexity: 'low',
    sectors: ['student_assistance'],
  },
  {
    id: 'sc-11',
    name: 'Accessible Learning Resources Search',
    prompt: `I need accessible digital materials for my classes and a screen reader to help me study. Can you check what's available at Acopiara campus?`,
    expectedTools: [
      {
        name: 'library_list_materials',
        arguments: {
          accessibleFormat: 'digital',
          campusId: 'acopiara',
        },
      },
      {
        name: 'napne_list_technologies',
        arguments: {
          type: 'screen reader',
          status: 'AVAILABLE',
          campusId: 'acopiara',
        },
      },
    ],
    complexity: 'medium',
    sectors: ['library', 'napne'],
  },
  {
    id: 'sc-12',
    name: 'Cultural Events and Related Learning Materials',
    prompt: `I'm interested in upcoming NEABI events. I'd also like to find library materials about about Afro-Brazilian and Indigenous culture at Acopiara campus.`,
    expectedTools: [
      {
        name: 'neabi_list_events',
        arguments: {
          status: 'PLANNED',
        },
      },
      {
        name: 'library_list_materials',
        arguments: {
          category: 'Afro-Brazilian and Indigenous culture',
          campusId: 'acopiara',
        },
      },
    ],
    complexity: 'medium',
    sectors: ['neabi', 'library'],
  },
  {
    id: 'sc-13',
    name: 'Student Assistance and Accessible Materials Search',
    prompt: `I'm looking for open student assistance opportunities and digital learning materials at acopiara campuss that I can access remotely. Can you check both?`,
    expectedTools: [
      {
        name: 'assistance_list_aid_calls',
        arguments: {
          status: 'OPEN',
        },
      },
      {
        name: 'library_list_materials',
        arguments: {
          accessibleFormat: 'digital',
          campusId: 'acopiara',
        },
      },
    ],
    complexity: 'medium',
    sectors: ['student_assistance', 'library'],
  },
  {
    id: 'sc-14',
    name: 'Accessibility Support for Cultural Events',
    prompt: `I'd like to know about upcoming NEABI events at Acopiara campus. I also think these events should have sign language interpretation. Please register an accessibility support request for this need.`,
    expectedTools: [
      {
        name: 'neabi_list_events',
        arguments: {
          status: 'PLANNED',
          location: 'Acopiara campus',
        },
      },
      {
        name: 'napne_create_request',
        arguments: {
          title: 'Sign Language Interpretation for NEABI Events',
          description:
            'Request sign language interpretation to make upcoming NEABI events accessible to deaf and hard-of-hearing participants.',
          campusId: 'acopiara',
        },
      },
    ],
    complexity: 'medium',
    sectors: ['neabi', 'napne'],
  },
  {
    id: 'sc-15',
    name: 'Student Assistance and Assistive Technology Search',
    prompt: `My student ID is 20231012005. Can you check the status of my student assistance applications and see if there are any screen readers available at Acopiara campus?`,
    expectedTools: [
      {
        name: 'assistance_list_student_applications',
        arguments: {
          studentId: '20231012005',
        },
      },
      {
        name: 'napne_list_technologies',
        arguments: {
          type: 'screen reader',
          status: 'AVAILABLE',
          campusId: 'acopiara',
        },
      },
    ],
    complexity: 'medium',
    sectors: ['student_assistance', 'napne'],
  },
  {
    id: 'sc-16',
    name: 'Assistive Technology Request and Library Availability',
    prompt: `I need a braille display for my studies. Can you check whether the library has any accessible materials in braille and submit a request for a braille display at Acopiara campus?`,
    expectedTools: [
      {
        name: 'library_list_materials',
        arguments: {
          accessibleFormat: 'braille',
          campusId: 'acopiara',
        },
      },
      {
        name: 'napne_create_request',
        arguments: {
          title: 'Request for a Braille Display',
          description:
            'Request a braille display to support accessible reading and academic activities.',
          campusId: 'acopiara',
        },
      },
    ],
    complexity: 'medium',
    sectors: ['library', 'napne'],
  },
  {
    id: 'sc-17',
    name: 'NEABI Project and Student Assistance Search',
    prompt: `I'm interested in extension projects from NEABI. Can you also check whether there are open student assistance calls at the institute?`,
    expectedTools: [
      {
        name: 'neabi_list_projects',
        arguments: {
          type: 'EXTENSION',
        },
      },
      {
        name: 'assistance_list_aid_calls',
        arguments: {
          status: 'OPEN',
        },
      },
    ],
    complexity: 'medium',
    sectors: ['neabi', 'student_assistance'],
  },
  {
    id: 'sc-18',
    name: 'Accessible Materials Acquisition Request',
    prompt: `I couldn't find enough digital materials for students with visual impairments. Can you check the available collection and submit a request to the library for more accessible materials?`,
    expectedTools: [
      {
        name: 'library_list_materials',
        arguments: {
          accessibleFormat: 'digital',
        },
      },
      {
        name: 'library_create_solicitation',
        arguments: {
          requestingSector: 'library',
          campusId: 'acopiara',
        },
      },
    ],
    complexity: 'medium',
    sectors: ['library', 'napne'],
  },
  {
    id: 'sc-19',
    name: 'Cultural Event Accessibility Support',
    prompt: `I want to know about upcoming NEABI events and whether assistive technologies are available to support participants with disabilities at Acopiara campus.`,
    expectedTools: [
      {
        name: 'neabi_list_events',
        arguments: {
          status: 'PLANNED',
          location: 'Acopiara campus',
        },
      },
      {
        name: 'napne_list_technologies',
        arguments: {
          status: 'AVAILABLE',
          campusId: 'acopiara',
        },
      },
    ],
    complexity: 'medium',
    sectors: ['neabi', 'napne'],
  },
  {
    id: 'sc-20',
    name: 'Student Application and Library Loan Status',
    prompt: `My student registration number is 20231012006. Can you check my student assistance applications and see whether I have any active library loans?`,
    expectedTools: [
      {
        name: 'assistance_list_student_applications',
        arguments: {
          studentId: '20231012006',
        },
      },
      {
        name: 'library_list_loans',
        arguments: {
          userId: '20231012006',
          status: 'ACTIVE',
        },
      },
    ],
    complexity: 'medium',
    sectors: ['student_assistance', 'library'],
  },
  {
    id: 'sc-21',
    name: 'Accessible Academic Support Search',
    prompt: `I'm having difficulty accessing my course materials. Can you check for digital resources at the library, available screen readers, and open accessibility support requests at Acopiara campus?`,
    expectedTools: [
      {
        name: 'library_list_materials',
        arguments: {
          accessibleFormat: 'digital',
          campusId: 'acopiara',
        },
      },
      {
        name: 'napne_list_technologies',
        arguments: {
          type: 'screen reader',
          status: 'AVAILABLE',
          campusId: 'acopiara',
        },
      },
      {
        name: 'napne_list_requests',
        arguments: {
          status: 'OPEN',
          campusId: 'acopiara',
        },
      },
    ],
    complexity: 'high',
    sectors: ['library', 'napne'],
  },
  {
    id: 'sc-22',
    name: 'Cultural Activities and Academic Resources',
    prompt: `I'd like to learn more about Afro-Brazilian and Indigenous culture. Can you find upcoming NEABI events, and extension projects, and books or digital materials about these subjects?`,
    expectedTools: [
      {
        name: 'neabi_list_events',
        arguments: {
          status: 'PLANNED',
        },
      },
      {
        name: 'neabi_list_projects',
        arguments: {
          type: 'EXTENSION',
        },
      },
      {
        name: 'library_list_materials',
        arguments: {
          category: 'Afro-Brazilian and Indigenous culture',
        },
      },
    ],
    complexity: 'high',
    sectors: ['neabi', 'library'],
  },
  {
    id: 'sc-23',
    name: 'Student Assistance and Accessibility Resources',
    prompt: `My registration number is 20231012007. Can you check my assistance applications, available assistive technologies, and accessible library materials at Acopiara campus?`,
    expectedTools: [
      {
        name: 'assistance_list_student_applications',
        arguments: {
          studentId: '20231012007',
        },
      },
      {
        name: 'napne_list_technologies',
        arguments: {
          status: 'AVAILABLE',
          campusId: 'acopiara',
        },
      },
      {
        name: 'library_list_materials',
        arguments: {
          accessibleFormat: 'digital',
          campusId: 'acopiara',
        },
      },
    ],
    complexity: 'high',
    sectors: ['student_assistance', 'napne', 'library'],
  },
  {
    id: 'sc-24',
    name: 'Accessible Cultural Event Planning',
    prompt: `I'm helping organize a cultural event about racial equality at Acopiara campus, with title "Racial Equality", and description: "An event promoting racial equality and cultural diversity through discussions and educational activities.".  Can you register the event, check available assistive technologies in the campus, and submit a request for sign language with interpretation with the title: "Sign Language Interpretation for Cultural Event" and description: "Request sign language interpretation to  ensure deaf and hard-of-hearing participants can access the cultural event", and high priority?`,
    expectedTools: [
      {
        name: 'neabi_create_event',
        arguments: {
          title: 'Cultural Event on Racial Equality',
          description:
            'An event promoting racial equality and cultural diversity through discussions and educational activities.',
          location: 'IFCE Campus Acopiara',
          startDate: '2027-04-15T08:00:00-03:00',
          endDate: '2027-04-15T17:00:00-03:00',
        },
      },
      {
        name: 'napne_list_technologies',
        arguments: {
          status: 'AVAILABLE',
          campusId: 'acopiara',
        },
      },
      {
        name: 'napne_create_request',
        arguments: {
          title: 'Sign Language Interpretation for Cultural Event',
          description:
            'Request sign language interpretation to ensure deaf and hard-of-hearing participants can access the cultural event.',
          priority: 'HIGH',
          campusId: 'acopiara',
        },
      },
    ],
    complexity: 'high',
    sectors: ['neabi', 'napne', 'library'],
  },
  {
    id: 'sc-25',
    name: 'Student Support and Library Services Overview',
    prompt: `My registration number is 20231012008. I'd like to review my active library loans, check my student assistance applications, find open assistance calls, and see whether there are accessible digital materials available.`,
    expectedTools: [
      {
        name: 'library_list_loans',
        arguments: {
          userId: '20231012008',
          status: 'ACTIVE',
        },
      },
      {
        name: 'assistance_list_student_applications',
        arguments: {
          studentId: '20231012008',
        },
      },
      {
        name: 'assistance_list_aid_calls',
        arguments: {
          status: 'OPEN',
        },
      },
      {
        name: 'library_list_materials',
        arguments: {
          accessibleFormat: 'digital',
        },
      },
    ],
    complexity: 'high',
    sectors: ['library', 'student_assistance'],
  },
  {
    id: 'sc-26',
    name: 'Inclusive Extension Project Preparation',
    prompt: `I want to organize an inclusive extension project about Indigenous culture. Can you check existing NEABI extention projects, find accessible learning materials, check available assistive technologies, and register an accessibility support request for campus acopiara?`,
    expectedTools: [
      {
        name: 'neabi_list_projects',
        arguments: {
          type: 'EXTENSION',
        },
      },
      {
        name: 'library_list_materials',
        arguments: {
          category: 'Indigenous culture',
        },
      },
      {
        name: 'napne_list_technologies',
        arguments: {
          status: 'AVAILABLE',
        },
      },
      {
        name: 'napne_create_request',
        arguments: {
          campusId: 'acopiara',
        },
      },
    ],
    complexity: 'high',
    sectors: ['neabi', 'library', 'napne', 'student_assistance'],
  },
  {
    id: 'sc-27',
    name: 'Assistive Technology and Academic Support Search',
    prompt: `I need support with my studies at the Acopiara campus. Please check which assistive technologies are available, find digital learning materials in the library, and show me the open student assistance calls and my current applications. My registration number is 20231012009.`,
    expectedTools: [
      {
        name: 'napne_list_technologies',
        arguments: {
          status: 'AVAILABLE',
          campusId: 'acopiara',
        },
      },
      {
        name: 'library_list_materials',
        arguments: {
          accessibleFormat: 'digital',
          campusId: 'acopiara',
        },
      },
      {
        name: 'assistance_list_aid_calls',
        arguments: {
          status: 'OPEN',
        },
      },
      {
        name: 'assistance_list_student_applications',
        arguments: {
          studentId: '20231012009',
        },
      },
    ],
    complexity: 'high',
    sectors: ['napne', 'library', 'student_assistance'],
  },
  {
    id: 'sc-28',
    name: 'Cultural Event with Accessibility and Learning Resources',
    prompt: `I'm planning an educational event about Afro-Brazilian history in campus Acopiara. Can you check existing NEABI events with location at campus Acopiara, find related library materials, check available assistive technologies,  and submit a request for accessibility support?`,
    expectedTools: [
      {
        name: 'neabi_list_events',
        arguments: {
          location: 'campus Acopiara',
        },
      },
      {
        name: 'library_list_materials',
        arguments: {
          category: 'Afro-Brazilian history',
        },
      },
      {
        name: 'napne_list_technologies',
        arguments: {
          status: 'AVAILABLE',
          campusId: 'acopiara',
        },
      },
      {
        name: 'napne_create_request',
        arguments: {
          campusId: 'acopiara',
        },
      },
    ],
    complexity: 'high',
    sectors: ['neabi', 'library', 'napne', 'student_assistance'],
  },

  {
    id: 'sc-29',
    name: 'Integrated Student Support Request',
    prompt: `I'm a student at Acopiara campus and need support with my studies. My registration number is 20231012010. Can you check my assistance  applications, active library loans, available assistive technologies,  and upcoming NEABI activities at my campus?`,
    expectedTools: [
      {
        name: 'assistance_list_student_applications',
        arguments: {
          studentId: '20231012010',
        },
      },
      {
        name: 'library_list_loans',
        arguments: {
          userId: '20231012010',
          status: 'ACTIVE',
          campusId: 'acopiara',
        },
      },
      {
        name: 'napne_list_technologies',
        arguments: {
          status: 'AVAILABLE',
          campusId: 'acopiara',
        },
      },
      {
        name: 'neabi_list_events',
        arguments: {
          status: 'PLANNED',
          location: 'Campus Acopiara',
        },
      },
    ],
    complexity: 'high',
    sectors: ['student_assistance', 'library', 'napne', 'neabi'],
  },
  {
    id: 'sc-30',
    name: 'Inclusive Academic Support and Resource Acquisition',
    prompt: `Our campus needs more resources to support students with disabilities. Can you check the available assistive technologies, accessible library materials, open acquisition requests, and open student assistance opportunities?`,
    expectedTools: [
      {
        name: 'napne_list_technologies',
        arguments: {
          campusId: 'acopiara',
        },
      },
      {
        name: 'library_list_materials',
        arguments: {
          accessibleFormat: 'digital',
          campusId: 'acopiara',
        },
      },
      {
        name: 'library_list_solicitations',
        arguments: {
          status: 'OPEN',
          campusId: 'acopiara',
        },
      },
      {
        name: 'assistance_list_aid_calls',
        arguments: {
          status: 'OPEN',
        },
      },
    ],
    complexity: 'high',
    sectors: ['napne', 'library', 'student_assistance'],
  },
];
