FROM node:20-slim
WORKDIR /app

# slim version of node:20 doesn't include openssl, which is needed for prisma
RUN apt-get update && apt-get install -y openssl && rm -rf /var/lib/apt/lists/*

# Copy lockfile and package.json files and install dependencies; uses cache to avoid reinstalling dependencies unnecessarily
COPY package.json package-lock.json ./
COPY apps/bot/package.json apps/bot/
COPY packages/database/package.json packages/database/
RUN npm ci

COPY . .
RUN npm run db:generate --workspace=@steve/database
RUN npx turbo run build --filter=@steve/bot...
RUN npm prune --omit=dev

# don't run as root for security
RUN useradd -m steve
USER steve

WORKDIR /app/apps/bot
CMD ["node", "dist/src/Steve.js"]
