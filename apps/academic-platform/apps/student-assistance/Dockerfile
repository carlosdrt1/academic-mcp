FROM node:26-alpine AS base

WORKDIR /app

COPY package.json package-lock.json ./

RUN npm ci

COPY . .

FROM base AS migrate

CMD ["npm", "run", "db:migrate:assistance"]

FROM base AS build

RUN npm run db:generate:assistance
RUN npx nest build student-assistance
RUN npm run build:libs
RUN npm prune --omit=dev

FROM node:26-alpine AS production

WORKDIR /app

ENV NODE_ENV=production

COPY --from=build --chown=node:node /app/package.json ./package.json
COPY --from=build --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/dist ./dist

USER node

EXPOSE 3004

CMD ["node", "dist/apps/student-assistance/main.js"]