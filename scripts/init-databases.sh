#!/bin/bash
set -e

for database in library neabi napne student_assistance; do
  psql -v ON_ERROR_STOP=1 \
    --username "$POSTGRES_USER" \
    --dbname "$POSTGRES_DB" \
    -c "CREATE DATABASE \"$database\";"
done