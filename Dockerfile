FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run check && npm test && npm run build

FROM node:24-alpine AS post
WORKDIR /app
ENV NODE_ENV=production
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --no-audit --no-fund \
  && rm -rf /usr/local/lib/node_modules /usr/local/bin/npm /usr/local/bin/npx /opt/yarn* /usr/local/bin/yarn* \
  && apk upgrade --no-cache
COPY post ./post
USER node
EXPOSE 3001
CMD ["node", "post/server.ts"]

FROM nginxinc/nginx-unprivileged:1.30-alpine-slim AS web
USER root
RUN apk upgrade --no-cache
USER 101
COPY nginx/site.conf /etc/nginx/conf.d/default.conf
COPY nginx/headers.conf /etc/nginx/snippets/headers.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 3000
