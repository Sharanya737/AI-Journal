# Architecture

## Scaling to 100k users

Replace SQLite with PostgreSQL and deploy multiple backend servers behind a load balancer.

## Reduce LLM cost

Cache previous analysis results and analyze each entry only once.

## Cache repeated analysis

Use Redis caching with hash(text) as key.

## Protect sensitive journal data

Use HTTPS encryption, authentication, and secure database access.