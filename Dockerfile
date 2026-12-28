FROM node:22-slim AS build
WORKDIR /site
ENV NEXT_TELEMETRY_DISABLED=1
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:22-slim
WORKDIR /site
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 HOSTNAME=0.0.0.0 PORT=3000
COPY --from=build --chown=node /site/.next/standalone ./
COPY --from=build --chown=node /site/.next/static ./.next/static
USER node
CMD ["node", "server.js"]
