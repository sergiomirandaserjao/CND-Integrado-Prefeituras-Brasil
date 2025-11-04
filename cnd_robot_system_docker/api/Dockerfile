FROM node:20-alpine
WORKDIR /usr/src/app
COPY package.json package-lock.json* ./
RUN npm install --production
COPY . .
RUN mkdir -p storage/pdfs storage/captchas
EXPOSE 3002
CMD ["node", "server.js"]
