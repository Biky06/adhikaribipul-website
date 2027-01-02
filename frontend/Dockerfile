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
# Kept separate from the mounted data volume so the entrypoint can seed it.
COPY --from=build /app/content /app/content-seed
COPY docker-entrypoint.sh /app/docker-entrypoint.sh
RUN sed -i 's/\r$//' /app/docker-entrypoint.sh && chmod +x /app/docker-entrypoint.sh
EXPOSE 3000
# Hosts inject PORT; default to 3000 locally. Seeds the data volume, then starts.
CMD ["/app/docker-entrypoint.sh"]
