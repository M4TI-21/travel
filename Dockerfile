# Wykorzystanie lekkiego obrazu Node.js
FROM node:18-alpine

# Ustawienie katalogu roboczego
WORKDIR /app

# Kopiowanie plików konfiguracyjnych i instalacja zależności
COPY package*.json ./
RUN npm install

# Kopiowanie reszty aplikacji i budowanie jej wersji produkcyjnej
COPY . .
RUN npm run build

# Nasłuchiwanie na porcie 3000
EXPOSE 3000

# Komenda startowa uruchamiająca zbudowany serwer Nitro (Nuxt)
CMD ["node", ".output/server/index.mjs"]