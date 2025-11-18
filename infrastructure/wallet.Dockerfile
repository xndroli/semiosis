# Semiosis Wallet Dockerfile
# Next.js 14 application
# This will be configured in Story 0.3

FROM node:20-alpine

WORKDIR /app

# Placeholder for Story 0.3: Next.js Wallet Containerization
# This file will be fully implemented in the next story

COPY package.json turbo.json ./
COPY apps/wallet/package.json ./apps/wallet/
COPY packages/shared/package.json ./packages/shared/

RUN npm install

COPY . .

RUN npm run build --filter=@semiosis/wallet

CMD ["npm", "run", "start", "--workspace=@semiosis/wallet"]
