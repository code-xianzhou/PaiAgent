# Build stage
FROM eclipse-temurin:17-jdk AS builder

WORKDIR /app

# Copy and build frontend
COPY frontend/ frontend/
RUN cd frontend && npm install && npm run build

# Copy frontend build to backend
RUN mkdir -p backend/src/main/resources/static
RUN cp -r frontend/dist/* backend/src/main/resources/static/

# Build backend
COPY backend/ backend/
RUN cd backend && chmod +x mvnw 2>/dev/null || true
RUN cd backend && mvn clean package -DskipTests

# Run stage
FROM eclipse-temurin:17-jre

WORKDIR /app

# Copy built jar
COPY --from=builder /app/backend/target/*.jar app.jar

EXPOSE 8080

ENV SPRING_PROFILES_ACTIVE=default
ENV JAVA_OPTS="-Xmx256m"

ENTRYPOINT ["sh", "-c", "java $JAVA_OPTS -jar app.jar"]
