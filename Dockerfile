# ============================================================
# Dockerfile de la aplicación Angular (La Taberna del Dado)
# Multi-stage: 1) compila Angular  2) sirve con nginx
# ============================================================

# ---------- Etapa 1: build ----------
FROM node:18-alpine AS build
WORKDIR /app

# Instalar dependencias (se aprovecha la caché si no cambian)
COPY package*.json ./
RUN npm install

# Copiar el resto del proyecto y compilar
COPY . .
RUN npm run build

# ---------- Etapa 2: servir con nginx ----------
FROM nginx:alpine

# Configuración de nginx para una SPA de Angular
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copiar la app compilada (Angular 18 genera la subcarpeta 'browser')
COPY --from=build /app/dist/taberna-del-dado/browser /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
