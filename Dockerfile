# ---- Giai đoạn 1: build React thành file tĩnh ----
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build          # tạo thư mục dist/

# ---- Giai đoạn 2: phục vụ file tĩnh bằng Nginx ----
FROM nginx:alpine
# Copy file đã build sang thư mục Nginx phục vụ
COPY --from=build /app/dist /usr/share/nginx/html
# Cấu hình Nginx (chuyển tiếp /api sang backend)
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
