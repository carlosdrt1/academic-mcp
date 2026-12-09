import {
  DescriptionType,
  ToolDescription,
} from '../../common/types/descriptions.type.js';

const descriptions: Record<string, ToolDescription> = {
  napne_list_technologies: {
    concise:
      'Lists NAPNE assistive technologies with optional filters by name, type, status, and campus.',

    moderate: `
      Retrieves assistive technologies managed by NAPNE.
      Supports filtering by name, type, status, and campus.
      Helps users identify available resources for accessibility support.
    `,

    detailed: `
      Retrieves assistive technologies registered under the NAPNE (Center for Assistance to People with Special Needs).

      Supports optional filtering by:
      - Name: searches technologies by their name (case-insensitive).
      - Type: filters technologies by their type.
      - Status: AVAILABLE, IN_USE, UNDER_MAINTENANCE, or UNAVAILABLE.
      - Campus ID: filters technologies by campus. Defaults to 'acopiara' when omitted.

      Each technology includes its name, description, type, quantities, and current status.

      Use this tool to search the assistive technology catalog and check availability before serving a request.

      This tool only retrieves technology information; it does not create, update, or delete technologies.
    `,
  },

  napne_get_technology: {
    concise:
      'Retrieves a NAPNE assistive technology by its ID.',

    moderate: `
      Retrieves detailed information about a specific assistive technology using its unique ID.
      Returns the technology's name, description, type, quantities, status, and campus.
    `,

    detailed: `
      Retrieves a specific assistive technology registered under the NAPNE (Center for Assistance to People with Special Needs).

      Requires:
      - Technology ID: the UUID identifying the technology.

      Returns the technology's information, including:
      - Name, description, and type.
      - Total quantity and available quantity.
      - Current status: AVAILABLE, IN_USE, UNDER_MAINTENANCE, or UNAVAILABLE.
      - Campus ID.

      Use this tool when detailed information about a particular assistive technology is needed, especially to confirm availability.

      This tool only retrieves information; it does not create, update, or delete technologies.
    `,
  },

  napne_create_technology: {
    concise:
      'Creates a NAPNE assistive technology with its name, description, type, and quantities.',

    moderate: `
      Registers a new assistive technology managed by NAPNE.
      Requires a name, description, and type.
      Supports quantities, status, and campus.
    `,

    detailed: `
      Creates a new assistive technology under the NAPNE (Center for Assistance to People with Special Needs).

      Requires the following information:
      - Name: technology name, with at least 1 character.
      - Description: technology description, with at least 1 character.
      - Type: technology type, with at least 1 character.

      Optional information:
      - Quantity: total number of units. Defaults to 1.
      - Available quantity: number of units available. Defaults to the total quantity. Cannot exceed the total quantity.
      - Status: AVAILABLE, IN_USE, UNDER_MAINTENANCE, or UNAVAILABLE. Defaults to AVAILABLE.
      - Campus ID: campus where the technology belongs. Defaults to 'acopiara'.

      Use this tool to register new assistive technologies such as equipment, software, and materials for accessibility support.

      This tool creates a technology; it does not update or delete existing technologies.
    `,
  },

  napne_update_technology: {
    concise: 'Updates the information of an existing NAPNE assistive technology.',

    moderate: `
      Updates an existing NAPNE assistive technology.
      Allows partial changes to its name, description, type, quantities, and status.
      Only the fields provided in the request are modified.
    `,

    detailed: `
      Updates an existing assistive technology registered under the NAPNE (Center for Assistance to People with Special Needs).

      Requires the technology ID to identify the record to be updated.

      Supports partial updates to the following fields:
      - Name: technology name, with at least 1 character when provided.
      - Description: technology description, with at least 1 character when provided.
      - Type: technology type, with at least 1 character when provided.
      - Quantity: total number of units.
      - Available quantity: number of units available. Cannot exceed the total quantity.
      - Status: AVAILABLE, IN_USE, UNDER_MAINTENANCE, or UNAVAILABLE.

      Only the fields provided in the request are modified. Omitted fields retain their current values.

      Use this tool to keep assistive technology information accurate, especially availability and maintenance status.

      This tool updates existing technology information; it does not create or delete technologies.
    `,
  },

  napne_delete_technology: {
    concise: 'Deletes an existing NAPNE assistive technology by its ID.',

    moderate: `
      Deletes an assistive technology registered in the NAPNE system using its unique ID.
      This operation fails when the technology has linked requests.
    `,

    detailed: `
      Deletes an assistive technology registered under the NAPNE (Center for Assistance to People with Special Needs).

      Requires:
      - Technology ID: the UUID identifying the technology to be deleted.

      Use this tool only when the technology should be permanently removed from the system.

      Important considerations:
      - This is a destructive operation.
      - Verify that the correct technology has been identified before proceeding.
      - The operation fails when the technology has linked requests, since request history must be preserved.

      This tool deletes an existing technology and does not support recovery through this operation.
    `,
  },

  napne_list_requests: {
    concise:
      'Lists NAPNE requests with optional filters by status, priority, category, requester, technology, and campus.',

    moderate: `
      Retrieves requests registered in the NAPNE system.
      Supports filtering by status, priority, category, requester ID, technology ID, and campus.
      Each request includes the associated assistive technology information.
    `,

    detailed: `
      Retrieves requests registered under the NAPNE (Center for Assistance to People with Special Needs).

      Supports optional filtering by:
      - Status: OPEN, UNDER_REVIEW, IN_PROGRESS, COMPLETED, or CANCELLED.
      - Priority: LOW, MEDIUM, HIGH, or URGENT.
      - Category: filters requests by their category.
      - Requester ID: retrieves requests of a specific requester.
      - Technology ID: retrieves requests associated with a specific assistive technology.
      - Campus ID: filters requests by campus.

      Each request includes its title, description, category, priority, status, and the associated assistive technology, when available.

      Use this tool to monitor accessibility support requests and their current status.

      This tool only retrieves request information; it does not create, update, or delete requests.
    `,
  },

  napne_get_request: {
    concise: 'Retrieves a specific NAPNE request by its ID, including its follow-ups.',

    moderate: `
      Retrieves detailed information about a specific NAPNE request using its unique ID.
      Returns the request's title, description, category, priority, status, associated technology, and follow-ups.
    `,

    detailed: `
      Retrieves a specific request registered in the NAPNE system.

      Requires:
      - Request ID: the UUID identifying the request.

      Returns the request's information, including:
      - Title, description, and category.
      - Priority: LOW, MEDIUM, HIGH, or URGENT.
      - Current status: OPEN, UNDER_REVIEW, IN_PROGRESS, COMPLETED, or CANCELLED.
      - Requester ID and campus, when available.
      - Associated assistive technology, when available.
      - Follow-ups registered for the request, ordered by date.

      Use this tool when detailed information about a particular accessibility support request is needed, especially to understand its history.

      This tool only retrieves information; it does not create, update, or delete requests.
    `,
  },

  napne_create_request: {
    concise:
      'Creates a NAPNE request with its title, description, category, and priority.',

    moderate: `
      Registers a new request in the NAPNE system.
      Requires a title, description, and category.
      Supports priority, requester ID, an optional associated technology, and campus.
    `,

    detailed: `
      Creates a new request under the NAPNE (Center for Assistance to People with Special Needs).

      Requires the following information:
      - Title: request title, with at least 3 characters.
      - Description: request description, with at least 3 characters.
      - Category: request category, with at least 1 character.

      Optional information:
      - Priority: LOW, MEDIUM, HIGH, or URGENT. Defaults to MEDIUM.
      - Requester ID: identifier of the user responsible for the request.
      - Technology ID: UUID of an existing assistive technology associated with the request. Must belong to the same campus.
      - Campus ID: campus related to the request. Defaults to 'acopiara'.

      The operation fails when the informed technology does not exist or does not belong to the informed campus.

      Use this tool to register accessibility support requests made by the academic community.

      The request is created with the OPEN status.

      This tool creates a request; it does not update or delete existing requests.
    `,
  },

  napne_update_request_status: {
    concise: 'Updates the status of an existing NAPNE request.',

    moderate: `
      Updates the status of a NAPNE request.
      The new status can be OPEN, UNDER_REVIEW, IN_PROGRESS, COMPLETED, or CANCELLED.
      Requests in a final status cannot be changed.
    `,

    detailed: `
      Updates the status of a request registered in the NAPNE system.

      Requires:
      - Request ID: the UUID identifying the request.
      - Status: the new status. One of OPEN, UNDER_REVIEW, IN_PROGRESS, COMPLETED, or CANCELLED.

      The operation fails when:
      - The request does not exist.
      - The request is in a final status (COMPLETED or CANCELLED), since final statuses cannot be changed.

      Use this tool to move accessibility support requests through their workflow, from OPEN to UNDER_REVIEW, then IN_PROGRESS, and finally COMPLETED or CANCELLED.

      This tool only changes the request status; it does not modify other request information.
    `,
  },

  napne_create_follow_up: {
    concise:
      'Registers a follow-up for a NAPNE request, documenting an action taken.',

    moderate: `
      Registers a follow-up for an existing NAPNE request.
      Requires a description.
      Supports an outcome, date, responsible ID, and status.
    `,

    detailed: `
      Registers a follow-up for a request in the NAPNE system.

      Requires:
      - Request ID: the UUID identifying the request.
      - Description: description of the action taken, with at least 3 characters.

      Optional information:
      - Outcome: result of the follow-up.
      - Date: follow-up date in ISO 8601 datetime format, including timezone offset. Defaults to the current date.
      - Responsible ID: identifier of the user responsible for the follow-up.
      - Status: follow-up status. Defaults to RECORDED.

      The operation fails when the request does not exist.

      Use this tool to document the history of actions taken to fulfill accessibility support requests.

      This tool creates a follow-up; it does not create, update, or delete requests.
    `,
  },

  napne_list_follow_ups: {
    concise:
      'Lists the follow-ups of a NAPNE request, ordered by date.',

    moderate: `
      Retrieves the follow-ups registered for a specific NAPNE request using its unique ID.
      Each follow-up includes its description, outcome, date, responsible ID, and status.
    `,

    detailed: `
      Retrieves the follow-ups registered for a request in the NAPNE system.

      Requires:
      - Request ID: the UUID identifying the request.

      Returns the follow-ups ordered by date, each including:
      - Description and outcome.
      - Date.
      - Responsible ID, when available.
      - Status.

      The operation fails when the request does not exist.

      Use this tool to understand the history of actions taken on an accessibility support request.

      This tool only retrieves information; it does not create, update, or delete follow-ups.
    `,
  },
};

export function getNapneToolDescription(toolName: string) {
  const type = (process.env.DESCRIPTION_TYPE?.toLowerCase() ||
    'concise') as DescriptionType;
  const tool = descriptions[toolName];

  return tool[type];
}
