# Generic frontend builder — works for CRA and Vite apps
# Build args:
#   NODE_VERSION — 16 or 22
#   APP_NAME     — directory name (cnsd, p1, p2, p3, p4)
#   BUILD_CMD    — build command to run
#   OUTPUT_DIR   — build output dir (build for CRA, dist for Vite)
ARG NODE_VERSION=22
FROM node:${NODE_VERSION}-alpine AS builder
WORKDIR /build
COPY ${APP_NAME}/package.json ./
RUN npm install --legacy-peer-deps 2>/dev/null || npm install
COPY ${APP_NAME}/ ./
RUN ${BUILD_CMD}

FROM nginx:alpine
COPY --from=builder /build/${OUTPUT_DIR} /usr/share/nginx/html/
