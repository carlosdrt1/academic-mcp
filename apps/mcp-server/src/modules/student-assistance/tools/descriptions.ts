import {
  DescriptionType,
  ToolDescription,
} from '../../common/types/descriptions.type.js';

const descriptions: Record<string, ToolDescription> = {
  assistance_list_aid_calls: {
    concise:
      'Lists student assistance aid calls with optional filters by title, modality, and status.',

    moderate: `
      Retrieves aid calls registered by the Student Assistance sector.

      Supports filtering by title, aid modality, and status.
      Title searches are case-insensitive and support partial matches.

      Use this tool to find aid calls and identify their current availability.
    `,

    detailed: `
      Retrieves aid calls published or registered by the Student Assistance sector.

      Supports the following optional filters:
      - Title: searches aid calls by title, using case-insensitive partial matching.
      - Modality: filters aid calls by their assistance modality.
      - Status: filters by OPEN, CLOSED, or SUSPENDED.

      All filters can be combined to narrow down the results.

      Use this tool to identify available assistance opportunities, locate specific aid calls, and support queries about student assistance programs.

      Results are ordered by creation date, from newest to oldest.

      This tool only retrieves aid call information; it does not create, update, or delete records.
    `,
  },

  assistance_get_aid_call: {
    concise:
      'Retrieves a specific aid call by its UUID, including the number of associated applications.',

    moderate: `
      Retrieves detailed information about a specific aid call using its UUID.

      The response also includes the total number of applications associated with the aid call.

      Use this tool to inspect an aid call and understand its current application volume.
    `,

    detailed: `
      Retrieves a specific aid call registered by the Student Assistance sector.

      Requires:
      - ID: the UUID of the aid call.

      Returns the aid call information, including:
      - Title and modality.
      - Current status: OPEN, CLOSED, or SUSPENDED.
      - Application opening and closing dates.
      - Creation and last update timestamps.
      - Total number of applications associated with the aid call.

      Use this tool when detailed information about a specific aid call is needed, especially to inspect its application period, current status, and number of registered applications.

      Returns a not-found error if no aid call matches the provided UUID.

      This tool only retrieves information; it does not modify the aid call.
    `,
  },

  assistance_create_aid_call: {
    concise:
      'Creates a new student assistance aid call with its title, modality, status, and application period.',

    moderate: `
      Creates a new aid call managed by the Student Assistance sector.

      Requires a title, modality, opening date, and closing date.
      The status defaults to OPEN when not provided.

      The closing date must be later than the opening date.

      Use this tool to register a new student assistance opportunity.
    `,

    detailed: `
      Creates a new aid call in the Student Assistance system.

      Requires the following information:
      - Title: the aid call title, with at least 3 characters.
      - Modality: the type of student assistance offered, with at least 3 characters.
      - Open date: the date and time when applications become available.
      - Closing date: the date and time when applications end.

      Optional field:
      - Status: OPEN, CLOSED, or SUSPENDED. Defaults to OPEN if not provided.

      Date fields must use ISO 8601 datetime format with an explicit timezone offset.

      Validation rules:
      - The title must contain at least 3 characters.
      - The modality must contain at least 3 characters.
      - The closing date must be later than the opening date.

      Use this tool to register new aid calls and make them available for consultation through the Student Assistance API.

      This operation creates a new record; it does not create applications or register students.
    `,
  },

  assistance_update_aid_call: {
    concise:
      'Updates an existing aid call by its UUID, allowing changes to its title, modality, status, and application period.',

    moderate: `
      Updates an existing aid call using its UUID.

      All editable fields are optional, allowing partial updates.
      The application period is validated to ensure that the closing date remains later than the opening date.

      Use this tool to modify aid call information or change its status.
    `,

    detailed: `
      Updates an existing aid call registered by the Student Assistance sector.

      Requires:
      - ID: the UUID of the aid call to update.

      Supports partial updates of the following fields:
      - Title: the aid call title, with at least 3 characters.
      - Modality: the type of student assistance offered, with at least 3 characters.
      - Status: OPEN, CLOSED, or SUSPENDED.
      - Open date: the date and time when applications become available.
      - Closing date: the date and time when applications end.

      All update fields are optional. Only provided fields are modified; omitted fields retain their current values.

      Date fields must use ISO 8601 datetime format with an explicit timezone offset.

      Validation rules:
      - The title must contain at least 3 characters.
      - The modality must contain at least 3 characters.
      - The closing date must remain later than the opening date, considering both updated and existing values.

      Use this tool to correct aid call information, adjust application periods, or change the current status.

      Returns a not-found error if no aid call matches the provided UUID.

      This operation modifies an existing record; it does not create a new aid call.
    `,
  },

  assistance_delete_aid_call: {
    concise: 'Permanently deletes an existing aid call by its UUID.',

    moderate: `
      Deletes an existing aid call using its UUID.

      Use this tool when an aid call must be removed from the Student Assistance system.

      This is a destructive operation and should only be performed when explicitly requested.
    `,

    detailed: `
      Permanently deletes an aid call registered by the Student Assistance sector.

      Requires:
      - ID: the UUID of the aid call to delete.

      Before deletion, the system verifies that the aid call exists.

      Returns a not-found error if no aid call matches the provided UUID.

      Use this tool only when an aid call must be permanently removed from the system.

      Warning:
      - This operation is destructive.
      - The deletion cannot be treated as a status change or temporary deactivation.
      - Consider checking the aid call and its associated applications before performing this operation.

      This tool deletes the aid call; it does not update its status or close its application period.
    `,
  },

  assistance_submit_application: {
    concise:
      'Submits a student application to an aid call, validating its status, submission period, and existing applications.',

    moderate: `
      Registers a student application for a specific aid call.

      Requires the aid call UUID and the student identifier.

      Applications can only be submitted when the aid call is OPEN and the current date is within its submission period.

      Prevents students from having multiple active applications for the same aid call.
    `,

    detailed: `
      Submits a new application to a specific student assistance aid call.

      Requires:
      - Call ID: the UUID of the aid call.
      - Student ID: the identifier of the student submitting the application.

      Before creating the application, the system validates the following conditions:
      - The aid call must exist.
      - The aid call status must be OPEN.
      - The current date and time must be within the submission period, considering the opening and closing dates.
      - The student must not have another application for the same aid call, except applications with CANCELLED status.

      Newly created applications automatically receive the SUBMITTED status.

      Use this tool when a student needs to register for an available aid call.

      Possible errors:
      - Not found: the specified aid call does not exist.
      - Conflict: the aid call is not open.
      - Conflict: the current date is outside the submission period.
      - Conflict: the student already has an active application for this aid call.

      This operation creates an application; it does not approve or evaluate the student's eligibility.
    `,
  },

  assistance_list_call_applications: {
    concise:
      'Lists applications submitted to a specific aid call, with an optional status filter.',

    moderate: `
      Retrieves applications associated with a specific aid call.

      Requires the aid call UUID and optionally supports filtering by application status.

      Results are ordered by submission date, from newest to oldest.

      Use this tool to monitor applications received by an aid call.
    `,

    detailed: `
      Retrieves applications submitted to a specific student assistance aid call.

      Requires:
      - Call ID: the UUID of the aid call.

      Supports the following optional filter:
      - Status: SUBMITTED, APPROVED, REJECTED, or CANCELLED.

      Results include the application records associated with the specified aid call and are ordered by submission date, from newest to oldest.

      Before retrieving applications, the system verifies that the aid call exists.

      Use this tool to monitor application volume, inspect submitted applications, and support the coordination of an aid call's selection process.

      Returns a not-found error if the specified aid call does not exist.

      This tool only retrieves application information; it does not create, evaluate, approve, reject, or modify applications.
    `,
  },

  assistance_list_student_applications: {
    concise:
      'Lists applications submitted by a specific student, with an optional status filter.',

    moderate: `
      Retrieves applications associated with a specific student identifier.

      Requires the student ID and optionally supports filtering by application status.

      Each result includes basic information about the associated aid call, including its UUID, title, and current status.

      Results are ordered by submission date, from newest to oldest.
    `,

    detailed: `
      Retrieves applications submitted by a specific student to student assistance aid calls.

      Requires:
      - Student ID: the identifier of the student whose applications should be retrieved.

      Supports the following optional filter:
      - Status: SUBMITTED, APPROVED, REJECTED, or CANCELLED.

      Each result includes:
      - Application information, including its ID, status, and submission date.
      - Associated aid call information, including its UUID, title, and current status.

      Results are ordered by submission date, from newest to oldest.

      Use this tool to track a student's applications, identify their current status, and retrieve the aid calls associated with their applications.

      This tool only retrieves application information; it does not create or modify applications.
    `,
  },

  assistance_get_application: {
    concise:
      'Retrieves a specific student application by its UUID, including the associated aid call information.',

    moderate: `
      Retrieves detailed information about a specific application using its UUID.

      The response includes the associated aid call information.

      Use this tool to inspect an application's current status and the aid call to which it belongs.
    `,

    detailed: `
      Retrieves a specific student assistance application.

      Requires:
      - ID: the UUID of the application.

      Returns the application record, including:
      - Application UUID.
      - Associated aid call UUID.
      - Student identifier.
      - Current application status.
      - Submission date.
      - Creation and last update timestamps.
      - Complete information about the associated aid call.

      Use this tool to inspect an individual application, verify its current status, and understand which aid call it belongs to.

      Returns a not-found error if no application matches the provided UUID.

      This tool only retrieves information; it does not modify the application.
    `,
  },

  assistance_update_application_status: {
    concise:
      'Updates the status of an existing student application by its UUID.',

    moderate: `
      Changes the status of an existing student application.

      Requires the application UUID and the new status.

      Only applications currently in SUBMITTED status can be updated.

      Use this tool to register an application's approval, rejection, or cancellation.
    `,

    detailed: `
      Updates the status of an existing student assistance application.

      Requires:
      - ID: the UUID of the application to update.
      - Status: the new application status, which must be one of SUBMITTED, APPROVED, REJECTED, or CANCELLED.

      The system validates the current application status before performing the update.

      Current transition rules:
      - SUBMITTED -> APPROVED
      - SUBMITTED -> REJECTED
      - SUBMITTED -> CANCELLED

      Applications can only be updated when their current status is SUBMITTED.

      Attempts to update an application that is already APPROVED, REJECTED, or CANCELLED result in a conflict error.

      The status cannot be changed back to SUBMITTED.

      Use this tool to record the outcome of an application review or cancel a submitted application.

      Returns a not-found error if no application matches the provided UUID.

      This operation modifies the application status; it does not change the associated aid call.
    `,
  },
};

export function getAssistanceToolDescription(toolName: string) {
  const type = (process.env.DESCRIPTION_TYPE?.toLowerCase() ||
    'concise') as DescriptionType;
  const tool = descriptions[toolName];

  return tool[type];
}
