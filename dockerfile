
# Use Node.js 24 Alpine as the base image
FROM node:24-alpine 

# Create the app directory and define it as the working directory
WORKDIR /app

# Copy package.json and package-lock.json to the working directory
COPY package*.json ./

# Install dependencies, omitting dev dependencies (no dev dependencies in this project. Good practice for production images)
RUN npm ci --omit=dev

# Copy the rest of the application code to the working directory aside from the files specified in .dockerignore
COPY . /app

USER node

# Expose the port the app runs on
EXPOSE 3000

# Define the command to run the application
CMD ["node", "index.js"]