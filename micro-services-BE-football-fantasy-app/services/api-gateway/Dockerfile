FROM node:20-alpine

WORKDIR /app

# Fix slow or blocked npm connections
RUN npm config set registry https://registry.npmmirror.com \
 && npm config set fetch-retries 5 \
 && npm config set fetch-timeout 600000

COPY package.json package-lock.json* tsconfig.json ./

RUN npm ci --no-audit --no-fund || npm i

COPY src ./src

EXPOSE 3001

CMD ["npm", "run", "dev"]
