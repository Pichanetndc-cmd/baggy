# ใช้ Node.js เวอร์ชัน LTS
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# สร้าง Prisma Client
RUN npx prisma generate

# สร้าง Next.js
RUN npm run build

EXPOSE 3000

CMD ["npm", "run", "start"]
