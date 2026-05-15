# Testing Profile: Backend Python

## Applies To

Python APIs, services, workers, and backend apps.

## Default Layers

- Unit: pytest
- Integration: pytest with test database or service doubles
- API: httpx, requests, Django/FastAPI/Flask test clients
- Contract: project-specific

## Required Spec Fields

- test command
- database setup
- external service strategy
- auth test strategy
- migration checks when relevant

