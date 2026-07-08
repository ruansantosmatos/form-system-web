# syntax=docker/dockerfile:1

# ---- Base image shared by all stages ----
# Pinned to a specific Node LTS + Alpine tag so builds are reproducible.
FROM node:22-alpine AS base
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

# ---- Dependencies stage ----
# Only the lockfile + manifest are copied here, so this layer (and the
# expensive `npm ci`) is only invalidated when actual dependencies change,
# not on every source edit.
FROM base AS deps
COPY package.json package-lock.json ./
RUN npm ci

# ---- Build stage ----
# Reuses node_modules from the deps layer, then copies the rest of the
# source. Source changes bust the cache starting here, never in `deps`.
FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Public, build-time value inlined into client bundles by Next.js.
ARG NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL

RUN npm run build

# ---- Runtime stage ----
# Minimal, non-root runtime image. Only the Next.js standalone output
# (traced production deps + server) and static assets are copied in,
# so devDependencies and the full node_modules never reach the final image.
FROM base AS runner
ENV NODE_ENV=production

RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nextjs

COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

CMD ["node", "server.js"]
