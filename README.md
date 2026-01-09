# QRP QR Studio

QRP QR Studio is a portfolio-focused full-stack application designed to demonstrate clean architecture and practical QR code generation use cases.

The project focuses on clarity, isolation between services, and safe configuration practices, making it suitable for public repositories and technical review.

## What this project does

The application allows generating QR codes for URLs, plain text, and simple product cards containing a name, price, and SKU.  
It provides a live preview on the frontend and exposes a small, clear REST API on the backend.

This project is intentionally kept simple to showcase structure, correctness, and developer discipline rather than feature overload.

## Tech Stack

Frontend is built with **Next.js (App Router)** and **TypeScript**.  
Backend is built with **FastAPI** and **Pydantic**.  
Docker and Docker Compose are used for local development and optional containerized setup.

## Project Structure

```text
qrp_qr_studio/
├─ qrp_backend/
│  ├─ qrp_app/
│  ├─ qrp_main.py
│  └─ qrp_requirements.txt
├─ qrp_frontend/
│  ├─ app/
│  ├─ package.json
│  └─ next.config.js
├─ docker-compose.yml
├─ .gitignore
└─ README.md


------------------------------------

Ports

The application uses isolated development ports:

Backend: 8010

Frontend: 3013

If the frontend port is already in use, it can be started on another port:  npm run dev -- -p 3014

------------------------------------

Environment configuration

This repository does not contain any real secrets.

If environment variables are required in the future, a template file can be used:  QRP_ENV=development
                                                                                   QRP_PORT=8010
                                                                                   QRP_OPENAI_API_KEY=

-------------------------------------
Docker support (optional)

If Docker Compose is configured, the entire stack can be started with:

docker compose up --build


Containers can be stopped with:

docker compose down
-------------------------------------

API documentation

If Swagger is enabled, API documentation is available at:

http://127.0.0.1:8010/docs

Security notes

No secrets are stored in this repository.
Sensitive files are excluded using .gitignore.
The frontend never accesses secrets directly.

Project status

This project is part of an evolving portfolio and may be extended with persistence, authentication, advanced QR styling, or an admin interface.

License

MIT License.