#!/bin/bash
# Build frontend and copy to backend static resources

echo "=== Building Frontend ==="
cd frontend
npm install
npm run build

echo "=== Copy built files to backend ==="
cd ..
# Remove old static files
rm -rf backend/src/main/resources/static/*
# Copy new build
cp -r frontend/dist/* backend/src/main/resources/static/

echo "=== Frontend build complete ==="
