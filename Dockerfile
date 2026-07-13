# Menggunakan Node.js versi 18 yang ringan (alpine)
FROM node:18-alpine

# Menentukan direktori kerja di dalam container
WORKDIR /app

# Menyalin file daftar paket (package.json)
COPY package*.json ./

# Menginstal semua library yang dibutuhkan
RUN npm install

# Menyalin seluruh kodingan ke dalam container
COPY . .

# Membuka port 5173 untuk Vite
EXPOSE 5173

# Menjalankan server development Vite (wajib pakai --host untuk Docker)
CMD ["npm", "run", "dev", "--", "--host"]