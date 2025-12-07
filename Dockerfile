# Multi-stage Dockerfile for building a Vite + React (TypeScript) app and serving with nginx
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
COPY pnpm-lock.yaml ./
RUN npm ci --omit=dev
COPY . .
RUN npm run build

FROM nginx:stable-alpine AS production
COPY --from=build /app/dist /usr/share/nginx/html
# Optional: copy custom nginx config (uncomment and add file if needed)
# COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["/usr/sbin/nginx", "-g", "daemon off;"]