FROM node:26-alpine AS builder
ENV COREPACK_ENABLE_DOWNLOAD_PROMPT=0
ENV FONTAWESOME_NPM_TOKEN=null
RUN npm install -g corepack && corepack enable
WORKDIR /app

COPY .npmrc .
COPY package.json .
COPY yarn.lock .
RUN --mount=type=secret,id=fontawesome_npm_token,env=FONTAWESOME_NPM_TOKEN \
    yarn install --frozen-lockfile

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
