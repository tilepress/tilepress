FROM node:22-alpine
WORKDIR /app
COPY package.json ./
RUN npm install --omit=dev --no-audit --no-fund
COPY client ./client
COPY scripts ./scripts
COPY public ./public
COPY src ./src
RUN npm run build
ENV NODE_ENV=production
EXPOSE 3090
USER node
CMD ["node", "src/server.js"]
