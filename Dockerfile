FROM python:3.12-slim
WORKDIR /app
COPY server ./server
COPY public ./public
RUN mkdir -p /app/data
EXPOSE 3001
CMD ["python3", "server/app.py"]
