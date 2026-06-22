FROM maven:3.9-eclipse-temurin-17 AS builder
WORKDIR /build
COPY pdf-converter/pom.xml ./
RUN mvn dependency:go-offline -B
COPY pdf-converter/src/ ./src/
RUN mvn package -DskipTests -B

FROM eclipse-temurin:17-jre-alpine
COPY --from=builder /build/target/pdf-converter-0.0.1-SNAPSHOT.jar /app/app.jar
EXPOSE 8080
CMD ["java", "-jar", "/app/app.jar"]
