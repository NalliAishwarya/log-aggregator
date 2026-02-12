# Distributed Log Aggregation & Search System

A distributed logging pipeline built using:

- Node.js + Express
- RabbitMQ
- Elasticsearch
- Docker

## Features

- Asynchronous log ingestion
- Bulk indexing using Elasticsearch
- Dead Letter Queue (DLQ)
- Search API
- Dockerized infrastructure

## Architecture

Client → API → RabbitMQ → Worker → Elasticsearch → Search API
