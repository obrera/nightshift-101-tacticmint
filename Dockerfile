FROM oven/bun:1.3.12 AS deps
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile --ignore-scripts

FROM deps AS build
COPY . .
ENV PUBLIC_BASE_URL=https://tacticmint101.colmena.dev
RUN bun run build

FROM oven/bun:1.3.12
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000
ENV PUBLIC_BASE_URL=https://tacticmint101.colmena.dev
COPY --from=build /app/package.json /app/bun.lock ./
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY --from=build /app/server.ts ./server.ts
COPY --from=build /app/src/tacticmint/util ./src/tacticmint/util
EXPOSE 3000
CMD ["bun", "run", "start"]
