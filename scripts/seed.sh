#!/bin/bash

cd ./apps/academic-platform

npx prisma db seed --config apps/neabi/prisma7.config.ts
npx prisma db seed --config apps/student-assistance/prisma7.config.ts
