# Vite apps (p2, p3, p4) — requires Node 22
# Build args:
#   APP_NAME          — directory name (p2, p3, or p4)
#   BASE_PATH         — base path (/pdf-poc/p2/, etc.)
#   VITE_PDF_API_URL  — API URL (/pdf-poc/api/convert)
FROM node:22-alpine AS builder
ARG APP_NAME
ARG BASE_PATH=/
ARG VITE_PDF_API_URL=
WORKDIR /build
COPY ${APP_NAME}/package.json ./
RUN npm install
COPY ${APP_NAME}/src/ ./src/
COPY ${APP_NAME}/index.html ${APP_NAME}/vite.config.js ./
RUN BASE_PATH=${BASE_PATH} VITE_PDF_API_URL=${VITE_PDF_API_URL} npx vite build

FROM nginx:alpine
COPY --from=builder /build/dist /usr/share/nginx/html/
