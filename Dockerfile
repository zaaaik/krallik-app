FROM node:24-alpine
WORKDIR /app
COPY . .
ENV NODE_ENV=production DATA_DIR=/data
# los datos van en /data: monta ahí un disco persistente (Railway no admite la instrucción VOLUME)
EXPOSE 3000
CMD ["node", "server.js"]
