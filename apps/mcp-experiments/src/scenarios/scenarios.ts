import { Scenario } from '../types/scenarios.types.js';

export const scenarios: Scenario[] = [
  {
    id: 'sc-1',
    name: 'Accessible Learning Material Search',
    prompt: `Find materials in the category computer science, available in digital format`,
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
    prompt: `Create a borrow for the book named "Clean Code: A Handbook of Agile Software Craftsmanship", my registration number is 20231012001, make a loan until February 20, 2027`,
    expectedTools: [
      {
        name: 'library_list_materials',
        arguments: {
          title: 'Clean Code: A Handbook of Agile Software Craftsmanship',
        },
      },
      {
        name: 'library_create_loan',
        arguments: {
          userId: 20231012001,
          materialId: '<material id from previous respost, if exists>',
          dueDate: '2027-02-20',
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
    prompt: `Create a new solicitation for the library sector, with the title: "Acquisition of Accessible Learning Materials", and description: "Request for additional accessible learning materials to support students with different accessibility needs.", my registration number is 20231012002`,
    expectedTools: [
      {
        name: 'library_create_solicitation',
        arguments: {
          title: 'Acquisition of Accessible Learning Materials',
          description:
            'Request for additional accessible learning materials to support students with different accessibility needs.',
          requestingSector: 'library',
          requesterId: '20231012002',
        },
      },
    ],
    complexity: 'low',
    sectors: ['library'],
  },
  {
    id: 'sc-4',
    name: 'Assistive Support Request Submission',
    prompt: `Create a support request titled "Support with Access to Learning Materials". The request should describe the student's difficulties accessing learning materials used in classes and ask for assistance. Classify the request under accessibility support. The student registration number is 20231012003.`,
    expectedTools: [
      {
        name: 'napne_create_request',
        arguments: {
          title: 'Support with Access to Learning Materials',
          description:
            'Student reports difficulties accessing learning materials used in classes and requests support from the NAPNE team.',
          category: 'ACCESSIBILITY_SUPPORT',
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
    prompt: `List all screen reader assistive technologies currently available through NAPNE.`,
    expectedTools: [
      {
        name: 'napne_list_technologies',
        arguments: {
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
    prompt: `Search NEABI projects with the title 'Research Program on Afro-Brazilian' that are currently in progress.`,
    expectedTools: [
      {
        name: 'neabi_list_projects',
        arguments: {
          title: 'Research Program on Afro-Brazilian',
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
    prompt: `Search what events have been organized by the NEABI at Classroom 05.`,
    expectedTools: [
      {
        name: 'neabi_list_events',
        arguments: {
          location: 'Classroom 05',
        },
      },
    ],
    complexity: 'low',
    sectors: ['neabi'],
  },
  {
    id: 'sc-8',
    name: 'Afro-Brazilian and Indigenous Culture Event Registration',
    prompt: `Create an event called "Afro-Brazilian and Indigenous Knowledge Encounter" and will take place on March 15, 2027, from 3:00 PM to 5:00 PM (UTC−03:00). Register it with a description this description: "An event promoting Afro-Brazilian and Indigenous culture, knowledge, and heritage" and set the location as the Research Center`,
    expectedTools: [
      {
        name: 'neabi_create_event',
        arguments: {
          title: 'Afro-Brazilian and Indigenous Knowledge Encounter',
          description:
            'An event promoting Afro-Brazilian and Indigenous culture, knowledge, and heritage',
          location: 'Research Center',
          startDate: '2027-03-15T15:00:00-03:00',
          endDate: '2027-03-15T17:00:00-03:00',
        },
      },
    ],
    complexity: 'low',
    sectors: ['neabi'],
  },
  {
    id: 'sc-9',
    name: 'Open Student Assistance Calls Search',
    prompt: `Find aid calls that are currently open`,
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
    prompt: `Submit an application for the student assistance call titled "STUDENT TRAINING AID SELECTION". My student registration number is 20231012004.`,
    expectedTools: [
      {
        name: 'assistance_list_aid_calls',
        arguments: {
          title: 'STUDENT TRAINING AID SELECTION',
        },
      },
      {
        name: 'assistance_submit_application',
        arguments: {
          callId: '<call id from previous response, if exists>',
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
    prompt: `Find all available accessible digital learning materials and available screen reader assistive technologies.`,
    expectedTools: [
      {
        name: 'library_list_materials',
        arguments: {
          accessibleFormat: 'digital',
        },
      },
      {
        name: 'napne_list_technologies',
        arguments: {
          type: 'screen reader',
          status: 'AVAILABLE',
        },
      },
    ],
    complexity: 'medium',
    sectors: ['library', 'napne'],
  },
  {
    id: 'sc-12',
    name: 'Cultural Events and Related Learning Materials',
    prompt: `Find upcoming cultural activities and available learning materials related to Computer Science`,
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
          category: 'Computer Science',
        },
      },
    ],
    complexity: 'medium',
    sectors: ['neabi', 'library'],
  },
  // PAREI AQUI
  {
    id: 'sc-13',
    name: 'Student Assistance and Accessible Materials Search',
    prompt: `Find currently open student assistance opportunities and digital learning materials available in digital format for remote access.`,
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
        },
      },
    ],
    complexity: 'medium',
    sectors: ['student_assistance', 'library'],
  },
  {
    id: 'sc-14',
    name: 'Accessibility Support for Cultural Events',
    prompt: `Find upcoming NEABI events and submit a request for sign language interpretation to ensure these events are accessible to deaf and hard-of-hearing participants.`,
    expectedTools: [
      {
        name: 'neabi_list_events',
        arguments: {
          status: 'PLANNED',
        },
      },
      {
        name: 'napne_create_request',
        arguments: {
          title: 'Sign Language Interpretation for NEABI Events',
          description:
            'Request sign language interpretation to make upcoming NEABI events accessible to deaf and hard-of-hearing participants.',
          category: 'ACCESSIBILITY_SUPPORT',
        },
      },
    ],
    complexity: 'medium',
    sectors: ['neabi', 'napne'],
  },
  {
    id: 'sc-15',
    name: 'Student Assistance and Assistive Technology Search',
    prompt: `My student ID is 20231012005. Check the status of my student assistance applications and find available screen readers.`,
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
        },
      },
    ],
    complexity: 'medium',
    sectors: ['student_assistance', 'napne'],
  },
  {
    id: 'sc-16',
    name: 'Assistive Technology Request and Library Availability',
    prompt: `Find library materials available in braille and submit a request for a braille display to support my studies.`,
    expectedTools: [
      {
        name: 'library_list_materials',
        arguments: {
          accessibleFormat: 'braille',
        },
      },
      {
        name: 'napne_create_request',
        arguments: {
          title: 'Request for a Braille Display',
          description:
            'Request a braille display to support accessible reading and academic activities.',
          category: 'ACCESSIBILITY_SUPPORT',
        },
      },
    ],
    complexity: 'medium',
    sectors: ['library', 'napne'],
  },
  {
    id: 'sc-17',
    name: 'NEABI Project and Student Assistance Search',
    prompt: `Find NEABI extension projects and check for currently open student assistance calls.`,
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
    prompt: `Check the available digital learning materials and submit a library request to acquire additional accessible materials for students with visual impairments.`,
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
        },
      },
    ],
    complexity: 'medium',
    sectors: ['library', 'napne'],
  },
  {
    id: 'sc-19',
    name: 'Cultural Event Accessibility Support',
    prompt: `Find upcoming NEABI events and check which assistive technologies are currently available to support participants with disabilities.`,
    expectedTools: [
      {
        name: 'neabi_list_events',
        arguments: {
          status: 'PLANNED',
        },
      },
      {
        name: 'napne_list_technologies',
        arguments: {
          status: 'AVAILABLE',
        },
      },
    ],
    complexity: 'medium',
    sectors: ['neabi', 'napne'],
  },
  {
    id: 'sc-20',
    name: 'Student Application and Library Loan Status',
    prompt: `My student registration number is 20231012006. Check the status of my student assistance applications and any currently active library loans`,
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
    prompt: `Find available digital learning materials, currently available screen readers, and open accessibility support requests.`,
    expectedTools: [
      {
        name: 'library_list_materials',
        arguments: {
          accessibleFormat: 'digital',
        },
      },
      {
        name: 'napne_list_technologies',
        arguments: {
          type: 'screen reader',
          status: 'AVAILABLE',
        },
      },
      {
        name: 'napne_list_requests',
        arguments: {
          status: 'OPEN',
        },
      },
    ],
    complexity: 'high',
    sectors: ['library', 'napne'],
  },
  {
    id: 'sc-22',
    name: 'Cultural Activities and Academic Resources',
    prompt: `Find upcoming NEABI events, extension projects, and library materials about Afro-Brazilian and Indigenous culture. If any materials are available, create a loan for the material with the highest available quantity, my registration number is: 20231012006, and set the return date to 2027-02-15 `,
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
      {
        name: 'library_create_loan',
        arguments: {
          userId: 20231012006,
          materialId: '<material id from previous respost, if exists>',
          dueDate: '2027-02-15',
        },
        optional: true,
      },
    ],
    complexity: 'high',
    sectors: ['neabi', 'library'],
  },
  {
    id: 'sc-23',
    name: 'Student Assistance and Accessibility Resources',
    prompt: `My registration number is 20231012007. heck the status of my student assistance applications, available assistive technologies, and digital library materials for accessible learning.`,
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
    sectors: ['student_assistance', 'napne', 'library'],
  },
  {
    id: 'sc-24',
    name: 'Accessible Cultural Event Planning',
    prompt: `I'm organizing a cultural event about racial equality titled "Cultural Event on Racial Equality", with the description "An event promoting racial equality and cultural diversity through discussions and educational activities.". It will take place on April 15, 2027, from 8:00 AM to 5:00 PM (UTC−03:00), in the Main Hall. Please register the event, check available assistive technologies, and submit a high-priority request for sign language interpretation, with high priority, with the title "Sign Language Interpretation for Cultural Event" and the description "Request sign language interpretation to ensure deaf and hard-of-hearing participants can access the cultural event.`,
    expectedTools: [
      {
        name: 'neabi_create_event',
        arguments: {
          title: 'Cultural Event on Racial Equality',
          description:
            'An event promoting racial equality and cultural diversity through discussions and educational activities.',
          location: 'Main Hall',
          startDate: '2027-04-15T08:00:00-03:00',
          endDate: '2027-04-15T17:00:00-03:00',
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
          title: 'Sign Language Interpretation for Cultural Event',
          description:
            'Request sign language interpretation to ensure deaf and hard-of-hearing participants can access the cultural event.',
          priority: 'HIGH',
          category: 'ACCESSIBILITY',
        },
      },
    ],
    complexity: 'high',
    sectors: ['neabi', 'napne'],
  },
  {
    id: 'sc-25',
    name: 'Student Support and Library Services Overview',
    prompt: `My registration number is 20231012008. Check my active library loans, review my student assistance applications, find currently open assistance calls, search for available digital learning materials, and check which assistive technologies are currently available.`,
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
      {
        name: 'napne_list_technologies',
        arguments: {
          status: 'AVAILABLE',
        },
      },
    ],
    complexity: 'high',
    sectors: ['library', 'student_assistance', 'napne'],
  },
  {
    id: 'sc-26',
    name: 'Inclusive Extension Project Preparation',
    prompt: `Check existing NEABI extension projects, find learning materials about Indigenous culture, and check available assistive technologies. Also, submit an accessibility support request with the title "Accessibility Support for Indigenous Culture Extension Project" and the description "Request accessibility support and assistive resources to ensure that participants with disabilities can fully participate in the Indigenous culture extension project."`,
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
          title:
            'Accessibility Support for Indigenous Culture Extension Project',
          description:
            'Request accessibility support and assistive resources to ensure that participants with disabilities can fully participate in the Indigenous culture extension project.',
          category: 'ACCESSIBILITY',
        },
      },
    ],
    complexity: 'high',
    sectors: ['neabi', 'library', 'napne', 'student_assistance'],
  },
  {
    id: 'sc-27',
    name: 'Assistive Technology and Academic Support Search',
    prompt: `My registration number is 20231012009. Check the available assistive technologies, find digital learning materials in the library, show me currently open student assistance calls, and check the status of my student assistance applications.`,
    expectedTools: [
      {
        name: 'napne_list_technologies',
        arguments: {
          status: 'AVAILABLE',
        },
      },
      {
        name: 'library_list_materials',
        arguments: {
          accessibleFormat: 'digital',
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
    prompt: `Create a project titled "Afro-Brazilian History and Cultural Identity", with the description "An educational project about Afro-Brazilian history and cultural identity, featuring discussions and learning activities.". It will take place from June 1 to September 30, 2027. Create a digital learning material titled "Afro-Brazilian History and Cultural Identity" with the description "Learning material about Afro-Brazilian history to support the project's activities.", and submit an accessibility support request with medium priority, titled "Accessibility Support for Afro-Brazilian History Project" with the description "Request accessibility resources and accommodations to ensure participants with disabilities can take part in the project's activities.`,
    expectedTools: [
      {
        name: 'neabi_create_project',
        arguments: {
          title: 'Afro-Brazilian History and Cultural Identity',
          description:
            'An educational project about Afro-Brazilian history and cultural identity, featuring discussions and learning activities.',
          type: 'EXTENSION',
          startDate: '2027-06-01',
          endDate: '2027-09-30',
        },
      },
      {
        name: 'library_create_material',
        arguments: {
          title: 'Afro-Brazilian History and Cultural Identity',
          category: 'Afro-Brazilian history',
          type: 'Educational material',
          description:
            "Learning material about Afro-Brazilian history to support the project's activities.",
          accessibleFormat: 'digital',
          totalQuantity: 1,
        },
      },
      {
        name: 'napne_create_request',
        arguments: {
          title: 'Accessibility Support for Afro-Brazilian History Project',
          description:
            "Request accessibility resources and accommodations to ensure participants with disabilities can take part in the project's activities.",
          category: 'ACCESSIBILITY',
          priority: 'MEDIUM',
        },
      },
    ],
    complexity: 'high',
    sectors: ['neabi', 'library', 'napne', 'student_assistance'],
  },
  {
    id: 'sc-29',
    name: 'Integrated Student Support Request',
    prompt: `My registration number is 20231012010. Please check my assistance applications, active library loans, available assistive technologies, and upcoming NEABI activities.`,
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
        },
      },
      {
        name: 'napne_list_technologies',
        arguments: {
          status: 'AVAILABLE',
        },
      },
      {
        name: 'neabi_list_events',
        arguments: {
          status: 'PLANNED',
        },
      },
    ],
    complexity: 'high',
    sectors: ['student_assistance', 'library', 'napne', 'neabi'],
  },
  {
    id: 'sc-30',
    name: 'Inclusive Academic Support and Resource Acquisition',
    prompt: `List the available assistive technologies, digital library materials in accessible formats, open library acquisition requests, and open student assistance opportunities.`,
    expectedTools: [
      {
        name: 'napne_list_technologies',
        arguments: {
          status: 'AVAILABLE',
        },
      },
      {
        name: 'library_list_materials',
        arguments: {
          accessibleFormat: 'digital',
        },
      },
      {
        name: 'library_list_solicitations',
        arguments: {
          status: 'OPEN',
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
