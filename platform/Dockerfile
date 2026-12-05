FROM node:22-alpine
WORKDIR /app
COPY server.js package.json ./
COPY public/ ./public/
ENV MODULES_DIR=/app/modules DATA_DIR=/app/data
EXPOSE 4321
CMD ["node", "server.js"]
