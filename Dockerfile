# syntax=docker/dockerfile:1

# ---------------------------------------------------------------------------
# base — Node fixo para todo mundo (Vite 8 exige Node >= 20.19 / 22.12)
# ---------------------------------------------------------------------------
FROM node:22-alpine AS base
WORKDIR /app

# ---------------------------------------------------------------------------
# deps — instala node_modules a partir do lockfile.
# Fica num estágio próprio: enquanto package.json/package-lock.json não mudarem,
# o Docker reaproveita esta camada do cache e pula o npm ci inteiro.
# ---------------------------------------------------------------------------
FROM base AS deps
COPY package.json package-lock.json ./
RUN npm ci

# ---------------------------------------------------------------------------
# dev — servidor Vite com HMR. É o estágio que o docker-compose usa.
# ---------------------------------------------------------------------------
FROM base AS dev
ENV VITE_DOCKER=true
COPY --from=deps /app/node_modules ./node_modules
COPY . .
EXPOSE 5173
CMD ["npm", "run", "dev"]

# ---------------------------------------------------------------------------
# build — roda tsc -b + vite build e gera /app/dist
# ---------------------------------------------------------------------------
FROM base AS build
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# ---------------------------------------------------------------------------
# prod — só os estáticos servidos por nginx. Sem Node, sem node_modules:
# a imagem final tem alguns MB em vez de algumas centenas.
# ---------------------------------------------------------------------------
FROM nginx:1.27-alpine AS prod
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
