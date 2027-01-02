# Full Next.js app (public site + admin CMS + API routes).
# Used for server hosts (Render / Railway / any Docker host). GitHub Pages keeps
# using the static export instead — see scripts/export-static.mjs.

# ---- deps ----
FROM node:20-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

# ---- build ----
FROM node:20-alpine AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# ---- runtime ----
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
# Ships .next, node_modules, public/, content/ and next.config.ts.
COPY --from=build /app/ ./
EXPOSE 3000
# Hosts inject PORT; default to 3000 locally.
CMD ["sh", "-c", "npx next start -p ${PORT:-3000}"]
