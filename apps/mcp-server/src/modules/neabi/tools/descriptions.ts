import {
  DescriptionType,
  ToolDescription,
} from '../../common/types/descriptions.type.js';

const descriptions: Record<string, ToolDescription> = {
  neabi_list_projects: {
    concise:
      'Lists NEABI projects with optional filters by title, type, and status.',

    moderate: `
      Retrieves projects managed by NEABI.
      Supports filtering by title, project type, and status, helping users identify ongoing, planned, completed, suspended, or cancelled research, extension, and teaching projects.
    `,

    detailed: `
      Retrieves projects registered under the NEABI (Center for Afro-Brazilian and Indigenous Studies).

      Supports filtering by:
      - Title: searches projects by their title.
      - Project type: RESEARCH, EXTENSION, TEACHING, or INTEGRATED.
      - Project status: PLANNING, IN_PROGRESS, COMPLETED, SUSPENDED, or CANCELLED.

      Use this tool to identify projects, understand their current status, and support coordination across institutional activities related to ethnic-racial relations, Afro-Brazilian history and culture, and Indigenous peoples.

      This tool only retrieves project information; it does not create or modify projects
    `,
  },

  neabi_get_project: {
    concise:
      'Retrieves a NEABI project by its ID, including its associated events.',

    moderate: `
      Retrieves detailed information about a specific NEABI project using its unique ID.
      Returns project metadata, including its title, description, type, status, dates, and associated events.
    `,

    detailed: `
      Retrieves a specific project registered under the NEABI (Center for Afro-Brazilian and Indigenous Studies).

      Requires:
      - Project ID: the UUID identifying the project.

      Returns the project's information, including:
      - Title and description.
      - Project type: RESEARCH, EXTENSION, TEACHING, or INTEGRATED.
      - Current status: PLANNING, IN_PROGRESS, COMPLETED, SUSPENDED, or CANCELLED.
      - Start and end dates.
      - Associated events.

      Use this tool when detailed information about a particular project is needed, especially to understand its activities and relationship with institutional events.

      This tool only retrieves information; it does not create, update, or delete projects.
    `,
  },

  neabi_create_project: {
    concise:
      'Creates a NEABI project with its title, description, type, and execution dates.',

    moderate: `
      Registers a new project managed by NEABI.
      Requires a title, description, project type, start date, and end date.
      Supports research, extension, teaching, and integrated projects.
    `,

    detailed: `
      Creates a new project under the NEABI (Center for Afro-Brazilian and Indigenous Studies).

      Requires the following information:
      - Title: project title, with at least 3 characters.
      - Description: project description, with at least 3 characters.
      - Project type: RESEARCH, EXTENSION, TEACHING, or INTEGRATED.
      - Start date: project execution start date in ISO 8601 datetime format, including timezone offset.
      - End date: project execution end date in ISO 8601 datetime format, including timezone offset.

      Use this tool to register institutional projects involving teaching, research, extension, or integrated activities related to NEABI's objectives.

      The project is created with its initial status according to the API's business rules.

      This tool creates a project; it does not update or delete existing projects.
    `,
  },

  neabi_update_project: {
    concise: 'Updates the information of an existing NEABI project.',

    moderate: `
      Updates an existing NEABI project.
      Allows partial changes to its title, description, type, start date, and end date.
      Only the fields provided in the request are modified.
    `,

    detailed: `
      Updates an existing project registered under the NEABI (Center for Afro-Brazilian and Indigenous Studies).

      Requires the project ID to identify the record to be updated.

      Supports partial updates to the following fields:
      - Title: project title, with at least 3 characters when provided.
      - Description: project description, with at least 3 characters when provided.
      - Project type: RESEARCH, EXTENSION, TEACHING, or INTEGRATED.
      - Start date: project execution start date in ISO 8601 datetime format, including timezone offset.
      - End date: project execution end date in ISO 8601 datetime format, including timezone offset.

      Only the fields provided in the request are modified. Omitted fields retain their current values.

      Use this tool to keep project information accurate as institutional activities evolve.

      This tool updates existing project information; it does not create or delete projects.
    `,
  },

  neabi_delete_project: {
    concise: 'Deletes an existing NEABI project by its ID.',

    moderate: `
      Deletes a project registered in the NEABI system using its unique ID.
      This operation removes the project and may affect information associated with it.
    `,

    detailed: `
      Deletes a project registered under the NEABI (Center for Afro-Brazilian and Indigenous Studies).

      Requires:
      - Project ID: the UUID identifying the project to be deleted.

      Use this tool only when the project should be permanently removed from the system.

      Important considerations:
      - This is a destructive operation.
      - Verify that the correct project has been identified before proceeding.
      - Check whether associated events or other records may be affected by the deletion, according to the API's deletion rules.
      - Do not use this tool when the intention is merely to mark a project as completed, suspended, or cancelled. Use an appropriate update operation instead.

      This tool deletes an existing project and does not support recovery through this operation.
    `,
  },

  neabi_list_events: {
    concise:
      'Lists NEABI events with optional filters by title, location, status, and associated project.',

    moderate: `
      Retrieves events registered in the NEABI system.
      Supports filtering by title, location, event status, and associated project ID.
      Helps users identify planned, ongoing, completed, or cancelled institutional events.
    `,

    detailed: `
      Retrieves events organized or managed by NEABI (Center for Afro-Brazilian and Indigenous Studies).

      Supports optional filtering by:
      - Title: searches events by their title.
      - Location: filters events by their location.
      - Event status: PLANNED, IN_PROGRESS, COMPLETED, or CANCELLED.
      - Project ID: retrieves events associated with a specific NEABI project.

      Use this tool to identify institutional events, monitor their execution status, and understand their relationship with NEABI projects.

      Events may be associated with research, extension, teaching, or integrated projects.

      This tool only retrieves event information; it does not create, update, or delete events.
    `,
  },

  neabi_get_event: {
    concise: 'Retrieves a specific NEABI event by its ID.',

    moderate: `
      Retrieves detailed information about a specific NEABI event using its unique ID.
      Returns event information, including its title, description, location, status, dates, and associated project.
    `,

    detailed: `
      Retrieves a specific event registered in the NEABI system.

      Requires:
      - Event ID: the UUID identifying the event.

      Returns event information, including:
      - Title and description.
      - Location.
      - Current status: PLANNED, IN_PROGRESS, COMPLETED, or CANCELLED.
      - Start and end dates.
      - Associated project ID, when available.

      Use this tool when detailed information about a particular event is needed, especially to understand its schedule, execution status, or relationship with an institutional project.

      This tool only retrieves event information; it does not create, update, or delete events.
    `,
  },

  neabi_create_event: {
    concise:
      'Creates a NEABI event with its title, description, location, and schedule.',

    moderate: `
      Registers a new event in the NEABI system.
      Requires a title, description, location, start date, and end date.
      An event can optionally be associated with an existing NEABI project.
    `,

    detailed: `
      Creates a new event organized or managed by NEABI (Center for Afro-Brazilian and Indigenous Studies).

      Requires the following information:
      - Title: event title, with at least 3 characters.
      - Description: event description, with at least 3 characters.
      - Location: event location, with at least 3 characters.
      - Start date: event start date in ISO 8601 datetime format, including timezone offset.
      - End date: event end date in ISO 8601 datetime format, including timezone offset.

      Optional information:
      - Project ID: UUID of an existing NEABI project associated with the event.
      - Status: PLANNED, IN_PROGRESS, COMPLETED, or CANCELLED. Defaults to PLANNED when omitted.

      Use this tool to register institutional events such as meetings, lectures, workshops, cultural activities, and other initiatives related to NEABI's objectives.

      When an event is part of a research, extension, teaching, or integrated project, associate it with the corresponding project whenever applicable.

      This tool creates a new event; it does not update or delete existing events.
    `,
  },

  neabi_update_event: {
    concise: 'Updates the information of an existing NEABI event.',

    moderate: `
      Updates an existing NEABI event.
      Allows partial changes to its title, description, location, status, schedule, and associated project.
      Only the fields provided in the request are modified.
    `,

    detailed: `
      Updates an existing event registered in the NEABI system.

      Requires:
      - Event ID: the UUID identifying the event to update.

      Supports partial updates to:
      - Project ID: UUID of the associated NEABI project. Can be changed to associate the event with another project.
      - Title: event title, with at least 3 characters when provided.
      - Description: event description, with at least 3 characters when provided.
      - Location: event location, with at least 3 characters when provided.
      - Status: PLANNED, IN_PROGRESS, COMPLETED, or CANCELLED.
      - Start date: event start date in ISO 8601 datetime format, including timezone offset.
      - End date: event end date in ISO 8601 datetime format, including timezone offset.

      Only the fields provided in the request are modified. Omitted fields retain their current values.

      Use this tool to keep event information accurate as institutional activities evolve.

      This tool updates existing event information; it does not create or delete events.
    `,
  },

  neabi_delete_event: {
    concise: 'Deletes an existing NEABI event by its ID.',

    moderate: `
      Deletes an event registered in the NEABI system using its unique ID.
      This is a destructive operation that permanently removes the event.
    `,

    detailed: `
      Deletes an event registered in the NEABI system.

      Requires:
      - Event ID: the UUID identifying the event to be deleted.

      Use this tool only when an event should be permanently removed from the system.

      Important considerations:
      - This is a destructive operation.
      - Verify that the correct event has been identified before proceeding.
      - Check whether the event is associated with a project and whether its deletion affects any related records, according to the API's deletion rules.
      - Do not use this tool when the intention is merely to indicate that an event has finished or been cancelled. Use the update operation to change its status instead.

      This tool deletes an existing event and does not support recovery through this operation.
    `,
  },
};

export function getNeabiToolDescription(toolName: string) {
  const type = (process.env.DESCRIPTION_TYPE?.toLowerCase() ||
    'concise') as DescriptionType;
  const tool = descriptions[toolName];

  return tool[type];
}
