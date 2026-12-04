# ---- Base (no NODE_ENV here so devDeps can install) ----
FROM node:22-alpine AS base
WORKDIR /app

# ---- deps: install with devDependencies ----
FROM node:22-alpine AS deps
WORKDIR /app
RUN corepack enable && apk add --no-cache libc6-compat
COPY package.json yarn.lock ./
# yarn.lock is the project's only lockfile (Yarn 1). --frozen-lockfile fails the
# build if package.json and yarn.lock disagree, instead of silently re-resolving.
RUN yarn install --frozen-lockfile --production=false

# ---- builder: prisma generate + next build (standalone) ----
FROM node:22-alpine AS builder
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# ✅ Fail fast if src/middleware.ts isn't in the build context
RUN ls -la src || true \
 && (test -f src/middleware.ts && echo "✅ Found src/middleware.ts" || (echo "❌ Missing src/middleware.ts"; exit 1))

# Prisma client
RUN yarn prisma:generate

# Build Next.js (standalone)
RUN yarn build

# 🔎 Print middleware manifest to CI logs
RUN node -e "const fs=require('fs');const p='.next/server/middleware-manifest.json'; console.log('\\n=== middleware-manifest ==='); console.log(fs.existsSync(p)?fs.readFileSync(p,'utf8'):'(missing)'); console.log('===========================\\n')"

# ---- runner: minimal prod image ----
FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

RUN apk add --no-cache libc6-compat \
 && addgroup -g 1001 -S nodejs \
 && adduser -S nextjs -u 1001

# Standalone server and assets
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public

# Include prisma migrations so `prisma migrate deploy` can run in container
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/scripts ./scripts
RUN npm i -g prisma@6.13.0

USER 1001
EXPOSE 3000
CMD ["node", "server.js"]
