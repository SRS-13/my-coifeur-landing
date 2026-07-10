FROM node:22-alpine AS builder

WORKDIR /app

# Copy dependency files
COPY package*.json ./

# Install dependencies
RUN npm install -f

# Copy the rest of the app source
COPY . .

# Copy development env file to .env
COPY .env.dev .env

# Build the Next.js app
RUN npm run build


FROM node:22-alpine AS runner

WORKDIR /app

# Copy package.json and lock file
COPY --from=builder /app/package*.json ./

# Copy built Next.js app
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/node_modules ./node_modules

# Copy optional next.config.* from builder if exists
RUN set -eux; \
    for f in next.config.*; do \
        if [ -f "/app/$f" ]; then \
            cp "/app/$f" ./; \
            fi; \
        done

COPY --from=builder /app/next.config.* ./
# Copy .env from builder stage
COPY --from=builder /app/.env ./

# Environment
ENV NODE_ENV=Development
ENV PORT=9431

# Expose the port
EXPOSE 9431

# Start Next.js
CMD ["npm", "start"]
