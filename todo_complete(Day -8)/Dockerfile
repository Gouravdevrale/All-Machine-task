# STEP 1: Build stage
FROM node:18-alpine AS build

WORKDIR /app

# package files copy
COPY package*.json ./

# dependencies install
RUN npm install

# source code copy
COPY . .

# react build
RUN npm run build


# STEP 2: Run stage (Nginx)
FROM nginx:alpine

# build output copy to nginx folder
COPY --from=build /app/dist /usr/share/nginx/html

# nginx port
EXPOSE 80

# nginx start
CMD ["nginx", "-g", "daemon off;"]
