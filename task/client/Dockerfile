# Stage 1: Build the React app
FROM node:18-alpine AS builder
WORKDIR /app

# Copy package files and install dependencies first
COPY package*.json ./
RUN npm install

# Now copy the rest of the source code
COPY . .

# Now, build the application
RUN npm run build

# Stage 2: Serve the static files with Nginx
FROM nginx:stable-alpine
COPY --from=builder /app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]