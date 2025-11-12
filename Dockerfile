# Build stage for Angular
FROM node:18.16.0 AS angular-build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Final stage with Python
FROM python:3.13.0
WORKDIR /prg_im

# Copy Angular build artifacts
COPY --from=angular-build /app/dist ./dist
COPY requirements.txt .
COPY app.py .

# Install Python dependencies
RUN pip install flask && \
    pip install -U flask-cors && \
    pip install -r requirements.txt

# Expose port
EXPOSE 5000

# Start the application
CMD ["python", "app.py"]

COPY  cors.py .
c++ -o cors cors.cpp    
