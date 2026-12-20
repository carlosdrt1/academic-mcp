# NAPNE API

API NestJS para cadastro de tecnologias assistivas, registro de demandas de acessibilidade e acompanhamento operacional do atendimento, seguindo a organização da Library API de referência.

## Organização

- `src/database`: módulo global e serviço Prisma com `@prisma/adapter-pg`.
- `src/modules/technologies`: cadastro, consulta, atualização, filtros e remoção de tecnologias assistivas.
- `src/modules/requests`: demandas, filtros, consulta de detalhes e atualização de status.
- `src/modules/health`: endpoints de liveness e readiness.
- `prisma/schema.prisma`: modelos `AssistiveTechnology`, `Request` e `FollowUp`.

## Endpoints

| Método | Endpoint                   | Descrição                                         |
| ------ | -------------------------- | ------------------------------------------------- |
| POST   | `/technologies`            | Cadastrar tecnologia assistiva                    |
| GET    | `/technologies`            | Listar e filtrar tecnologias                      |
| GET    | `/technologies/:id`        | Consultar tecnologia                              |
| PATCH  | `/technologies/:id`        | Atualizar tecnologia e disponibilidade            |
| DELETE | `/technologies/:id`        | Remover tecnologia sem demandas vinculadas        |
| POST   | `/requests`                | Registrar demanda                                 |
| GET    | `/requests`                | Listar e filtrar demandas                         |
| GET    | `/requests/:id`            | Consultar demanda e acompanhamentos               |
| PATCH  | `/requests/:id/status`     | Atualizar status da demanda                       |
| POST   | `/requests/:id/follow-ups` | Registrar acompanhamento                          |
| GET    | `/requests/:id/follow-ups` | Listar acompanhamentos                            |
| GET    | `/health/live`             | Verificar se a aplicação está ativa               |
| GET    | `/health/ready`            | Verificar disponibilidade da aplicação e do banco |

Filtros disponíveis:

- `GET /technologies?status=AVAILABLE&type=SCREEN_READER`
- `GET /requests?status=OPEN&priority=HIGH`

## Integração ao monorepo

Esta pasta foi montada como uma aplicação do mesmo monorepo da Library API. Ela reutiliza os pacotes e convenções já presentes no workspace, incluindo `@app/common`, `nestjs-pino`, NestJS, Zod, Prisma 7 e `@prisma/adapter-pg`. O ZIP de referência não continha o `package.json` raiz nem os arquivos de configuração do workspace; por isso, esses arquivos não foram recriados aqui.

1. Copie a pasta para `apps/napne` no monorepo.
2. Crie `apps/napne/.env` a partir de `.env.example` e configure `DATABASE_URL`.
3. Gere o Prisma Client usando a configuração `apps/napne/prisma7.config.ts`:

   ```bash
   npx prisma generate --config apps/napne/prisma7.config.ts
   ```

4. Crie/aplique a migração inicial:

   ```bash
   npx prisma migrate dev --config apps/napne/prisma7.config.ts --name init
   ```

5. Execute o seed a partir da raiz do monorepo:

   ```bash
   npx tsx apps/napne/prisma/seed.ts
   ```

6. Registre a aplicação `napne` nos arquivos de configuração/scripts do workspace, seguindo os mesmos registros já existentes para `library` (por exemplo, configuração do Nest CLI, TypeScript paths e scripts de generate/migrate/seed).

## Regras implementadas

- A quantidade disponível não pode ser maior que a quantidade total da tecnologia.
- Uma tecnologia não pode ser removida enquanto existirem demandas vinculadas a ela.
- Demandas em status `COMPLETED` ou `CANCELLED` são finais e não podem ter o status alterado novamente.
- Acompanhamentos são registrados dentro de uma demanda existente e são excluídos em cascata se a demanda for removida diretamente no banco.
- Os dados são operacionais. Não registrar diagnósticos, laudos, prontuários ou informações clínicas de estudantes.

## Observações

- O campo `@@index([tipo])` recebido no schema foi corrigido para `@@index([type])`, pois o modelo define o campo `type`.
- O datasource segue o padrão Prisma 7 do projeto de referência: a URL é fornecida por `prisma7.config.ts`, não pelo bloco `datasource` do schema.
- O cliente gerado em `src/generated/prisma` foi intencionalmente omitido do ZIP; gere-o no workspace com o comando acima para que corresponda a este schema.
