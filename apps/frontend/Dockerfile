
FROM node:20.12.2-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build


FROM nginx:1.27-alpine AS production

# Copy built assets to nginx html folder
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy a default nginx config (optional)
COPY nginx.conf /etc/nginx/conf.d/default.conf
