FROM mcr.microsoft.com/playwright:latest
WORKDIR /usr/src/app
COPY package.json package-lock.json* ./
RUN npm ci --production
COPY . .
RUN mkdir -p /usr/src/app/api/storage/pdfs /usr/src/app/api/storage/captchas
CMD ["node", "process.js"]
