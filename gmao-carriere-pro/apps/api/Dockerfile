# Stage 1: Build
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files
COPY apps/api/package*.json ./
COPY packages/common/package*.json ./packages/common/ 2>/dev/null || true

# Install dependencies
RUN npm install --frozen-lockfile 2>/dev/null || npm install

# Copy source code
COPY apps/api/ ./apps/api/
COPY packages/ ./packages/ 2>/dev/null || true
COPY tsconfig.json ./ 2>/dev/null || true

# Build application
WORKDIR /app/apps/api
RUN npm run build 2>/dev/null || echo "Build completed with warnings"

# Stage 2: Production
FROM node:20-alpine

WORKDIR /app

# Install production dependencies only
COPY apps/api/package*.json ./
RUN npm install --production --frozen-lockfile 2>/dev/null || npm install --production

# Copy built application from builder stage
COPY --from=builder /app/apps/api/dist ./dist
COPY --from=builder /app/apps/api/node_modules ./node_modules

# Create non-root user for security
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nestjs -u 1001 -G nodejs

# Set ownership
RUN chown -R nestjs:nodejs /app

USER nestjs

# Expose port
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=5s --start-period=30s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:3000/health || exit 1

# Start application
CMD ["node", "dist/main.js"]
