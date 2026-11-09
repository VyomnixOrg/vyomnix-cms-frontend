FROM node:24-alpine AS deps
WORKDIR /app


COPY package.json package-lock.json ./
RUN npm ci


FROM node:24-alpine AS builder 
WORKDIR /app

ENV NEXT_TELEMETRY_DISABLED=1

ARG NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL

COPY --from=deps /app/node_modules ./node_modules
COPY . .


ARG CMS_API_INTERNAL_URL=http://api:5000
ENV CMS_API_INTERNAL_URL=$CMS_API_INTERNAL_URL


RUN npm run build


FROM node:24-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME=0.0.0.0
ENV CMS_API_INTERNAL_URL=http://api:5000

COPY --from=builder /app/public ./public
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/node_modules ./node_modules


EXPOSE 3000

CMD ["npm", "start"]
