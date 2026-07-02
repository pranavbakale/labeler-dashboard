# # Frontend Dockerfile
# FROM node:20-slim

# WORKDIR /app
# COPY package.json pnpm-lock.yaml* package-lock.json* ./
# RUN if [ -f pnpm-lock.yaml ]; then corepack enable && corepack prepare pnpm@latest --activate && pnpm i;     elif [ -f package-lock.json ]; then npm ci; else npm install; fi

# COPY . .
# EXPOSE 5173
# CMD [ "npm", "run", "dev", "--", "--host", "0.0.0.0" ]









# # Frontend Dockerfile (production preview)
# FROM node:20-slim

# WORKDIR /app

# # Install deps
# COPY package.json ./
# RUN npm install

# # Copy source and build
# COPY . .
# RUN npm run build

# # Expose and serve the built app
# EXPOSE 5173
# CMD [ "npm", "run", "preview", "--", "--host", "0.0.0.0", "--port", "5173" ]














# Frontend Dockerfile (production preview)
FROM node:20-slim

WORKDIR /app

# Install deps
COPY package.json ./
RUN npm install

# Copy source and build
COPY . .
RUN npm run build

# Expose and serve the built app
EXPOSE 5173
CMD [ "npm", "run", "preview", "--", "--host", "0.0.0.0", "--port", "5173" ]
