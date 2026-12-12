FROM node:26-alpine AS builder
ENV COREPACK_ENABLE_DOWNLOAD_PROMPT=0
RUN npm install -g corepack && corepack enable
WORKDIR /app

COPY package.json .
COPY yarn.lock .
RUN yarn install

COPY . .
RUN yarn build

FROM node:26-alpine AS server
ENV NODE_ENV=production
WORKDIR /app

COPY --from=builder /app/.next/standalone .
COPY --from=builder /app/.next/static .next/static
COPY --from=builder /app/public public
COPY --from=builder /app/LICENSE.md LICENSE.md

CMD node server.js
