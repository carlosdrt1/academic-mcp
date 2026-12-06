# academic-platform

## Running

### 1. Configure environment variables

Create a `.env` file in the application directory you want to run.

For example:

```bash
apps/library/.env
```

Use the corresponding `.env.example` file as a reference and configure the required environment variables.

### 2. Install dependencies

From the monorepo root directory, install the project dependencies:

```bash
npm install
```

### 3. Set up the database

Run the Prisma migrations and generate the Prisma Client for the application you want to work with.

Replace `app` with the name of your target application (e.g., `library`, `neabi`):

```bash
npm run db:migrate:app
npm run db:generate:app
```

### 4. Run the application

Start the application using NestJS CLI:

```bash
npx nest start app
```

Replace `app` with the name of the application you want to run.
