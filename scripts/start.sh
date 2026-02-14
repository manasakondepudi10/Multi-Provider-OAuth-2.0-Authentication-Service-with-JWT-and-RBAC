#!/bin/sh

echo "Running Prisma migrations..."
npx prisma migrate deploy

echo "Running seed..."
npx prisma db seed

echo "Starting server..."
npm run dev
