# CRA apps (cnsd, p1) — requires Node 16
FROM node:16-alpine AS builder
ARG APP_NAME
ARG PUBLIC_URL
ARG REACT_APP_PDF_API_URL=
WORKDIR /build
COPY ${APP_NAME}/package.json ./
RUN npm install --legacy-peer-deps
COPY ${APP_NAME}/src/ ./src/
COPY ${APP_NAME}/public/ ./public/
RUN PUBLIC_URL=${PUBLIC_URL} REACT_APP_PDF_API_URL=${REACT_APP_PDF_API_URL} npm run build

FROM nginx:alpine
COPY --from=builder /build/build /usr/share/nginx/html/
