FROM node:20-alpine

# Set working directory
WORKDIR /app

# Use a faster npm registry and increase timeout to avoid ETIMEDOUT errors
RUN npm config set registry https://registry.npmmirror.com \
 && npm config set fetch-retries 5 \
 && npm config set fetch-timeout 600000

# Copy dependency files
COPY package.json package-lock.json* tsconfig.json ./

# Install dependencies (with fallback)
RUN npm ci --no-audit --no-fund || npm i

# Copy source code
COPY src ./src

# Expose port
EXPOSE 3004

# Start app
CMD ["npm", "run", "dev"]
