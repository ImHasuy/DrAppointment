# DrAppointment

Simple software for managing appointments at a doctor's office: a Hungarian-language booking
website for patients (Angular) and a REST API for appointments, patients and examinations (NestJS + MySQL).

<p align="center">
  <img src="etc/demovideo.gif" alt="DrAppointment booking flow demo" width="900" />
</p>

## Contents

- [Features](#features)
- [Tech stack](#tech-stack)
- [Repository layout](#repository-layout)
- [Getting started](#getting-started)
- [Frontend](#frontend)
- [Backend](#backend)
- [Connecting the frontend to the backend](#connecting-the-frontend-to-the-backend)
- [Testing](#testing)

## Features

**Patient booking site (frontend, in Hungarian)**

- Welcome page with the weekly opening hours and a call to action.
- Calendar where only Monday–Friday can be chosen. Past days, days off (public holidays, training days)
  and fully booked days are disabled and labelled.
- 20-minute time slots between 08:00–12:00 and 13:00–15:00. Booked and past slots are disabled.
- Optional comment for the doctor (max. 1000 characters).
- Confirmation popup. The result (success or failure) is shown for 5 seconds, then the user is
  redirected to the welcome page.

**REST API (backend)**

- CRUD endpoints for appointments, patients and examinations.
- JWT authentication (keys fetched from a JWKS URL) with role-based access.
- OpenAPI / Swagger documentation.
- Health check with a database ping.
- Database migrations run automatically on startup.

## Tech stack

| Part     | Technologies                                                                     |
| -------- | -------------------------------------------------------------------------------- |
| Frontend | Angular 22 (standalone components, signals), Tailwind CSS 4, Angular CDK, Vitest |
| Backend  | NestJS 12, TypeORM, MySQL 8, Passport JWT + JWKS, class-validator, Swagger, Jest |
| Tooling  | Docker / Docker Compose, Prettier, oxlint                                        |

## Repository layout

```
DrAppointment/
├── frontend/                     # Angular booking site (see frontend/README.md, in Hungarian)
├── backend/                      # NestJS REST API
├── etc/                          # assets for documentation (demo GIF)
├── docker-compose.yaml           # backend + MySQL (production build)
├── docker-compose.override.yaml  # dev overrides: watch mode, mounted sources
└── .env                          # local secrets for Compose (not committed)
```

## Getting started

### Prerequisites

- Node.js and npm
- Docker and Docker Compose (for the backend and the database)

### 1. Environment variables

Create a `.env` file in the repository root. Docker Compose and the backend both read it.

| Variable            | Description                                  |
| ------------------- | -------------------------------------------- |
| `DATABASE_USERNAME` | MySQL user                                   |
| `DATABASE_PASSWORD` | MySQL password                               |
| `DATABASE`          | MySQL database name                          |
| `JWKS_URL`          | URL of the JWKS endpoint used to verify JWTs |

### 2. Backend + database

```bash
docker compose up --build
```

- API: `http://localhost:3000` (URI versioning, e.g. `http://localhost:3000/v1/appointments`)
- Swagger UI: `http://localhost:3000/docs`
- Health check: `http://localhost:3000/health`
- MySQL: `localhost:3306`

`docker-compose.override.yaml` is applied automatically. It runs the backend with
`npm run start:dev` (watch mode) and mounts `backend/src` and `backend/test`, so code changes reload
without rebuilding the image. To run the production image only:

```bash
docker compose -f docker-compose.yaml up --build
```

### 3. Frontend

```bash
cd frontend
npm install
npm start          # http://localhost:4200
```

The frontend currently runs on **dummy data**, so it works without the backend
(see [Connecting the frontend to the backend](#connecting-the-frontend-to-the-backend)).

## Frontend

Detailed documentation in Hungarian: [frontend/README.md](frontend/README.md).

### Routes

| Path        | Page                                                    |
| ----------- | ------------------------------------------------------- |
| `/`         | Welcome page                                            |
| `/foglalas` | Booking: day → time slot → comment → confirmation popup |

### Architecture

```
frontend/src/app/
├── core/                      # no UI, only logic and data access
│   ├── config/                # API base URL, mock switch
│   ├── models/                # data shapes (one interface per file)
│   ├── utils/                 # DateUtils, HungarianDateFormat, Countdown
│   ├── domain/                # business rules as plain classes
│   └── api/                   # BookingApi (abstract) + HTTP and mock implementations
├── features/
│   ├── welcome/               # welcome page
│   └── booking/               # BookingStore, booking page, calendar, slot picker, comment, dialog
└── layout/header/             # shared header
```

Design principles:

- **Layers.** `features` depends on `core`, never the other way round, so the UI and the logic can
  change independently.
- **One class per file, one responsibility per class.**
- **The business rules live in `core/domain`.** These are plain TypeScript classes, unit-testable
  without Angular:
  - `TimeOfDay`: a wall-clock time;
  - `WorkingPeriod`: a block of opening hours, e.g. 08:00–12:00;
  - `WorkingSchedule`: working weekdays, periods and slot length. Change the opening hours here and
    the calendar and the welcome page follow;
  - `TimeSlot`: one slot of a specific day and its status;
  - `Availability`: decides whether a day or a slot can be booked.
- **The API sits behind an abstraction.** Components depend on the abstract `BookingApi` class.
  `provideBookingApi()` binds it to `MockBookingApi` or `HttpBookingApi`.
- **State uses signals.** `BookingStore` exposes read-only signals and changes them only through
  methods (`selectDate`, `selectTime`, `setComment`, …). It is provided per page, so the page
  starts fresh on every visit.

## Backend

### Modules

| Module         | Responsibility                                                              |
| -------------- | --------------------------------------------------------------------------- |
| `appointments` | Appointments: `date`, `comment`, linked to a patient and an examination     |
| `patient`      | Patients: `name`, `sex`, `ssn`, `birthYear`                                 |
| `examination`  | Examination types: `name`, `durationInMin`                                  |
| `auth`         | JWT strategy (JWKS), `JwtAuthGuard`, `RolesGuard`, `@HasRoles()` decorator  |
| `health`       | `GET /health` with a database ping (Terminus)                               |
| `database`     | TypeORM data source and automatic migrations on startup                     |

Each domain module follows the same layering: controller → service → repository → entity, with DTOs
validated by `class-validator`. The global `ValidationPipe` uses `whitelist` and
`forbidNonWhitelisted`, so the API rejects request fields it doesn't know.

### Endpoints (v1)

All endpoints below except `/health` require a bearer token with the `admin` role.

| Resource     | Endpoints                                                                               |
| ------------ | --------------------------------------------------------------------------------------- |
| Appointments | `POST /v1/appointments`, `GET /v1/appointments`, `GET/PATCH/DELETE /v1/appointments/:id` |
| Patients     | `POST /v1/patient`, `GET /v1/patient`, `GET/PATCH/DELETE /v1/patient/:id`                |
| Examinations | `POST /v1/examination`, `GET /v1/examination`, `GET/PATCH/DELETE /v1/examination/:id`    |
| Health       | `GET /health` (no version, no auth)                                                     |

The full request and response schemas are in Swagger at `/docs`.

### Running without Docker

```bash
cd backend
npm install
npm run start:dev
```

This needs a reachable MySQL instance and the environment variables above. The backend reads `.env`
from `backend/` and from the repository root.

## Connecting the frontend to the backend

The response formats for the booking-related endpoints are not final yet, so the frontend ships with an
in-memory mock. The switch is in `frontend/src/app/core/config/api.config.ts`:

```ts
export const API_BASE_URL = 'http://localhost:3000/v1';
export const USE_MOCK_API = true; // set to false to call the real backend
```

The frontend uses these endpoints:

| Purpose        | Frontend method             | Expected endpoint                | Backend status            |
| -------------- | --------------------------- | -------------------------------- | ------------------------- |
| Occupied slots | `getAppointments(from, to)` | `GET /v1/appointments?from=&to=` | exists; no date filtering |
| Days off       | `getSpecialDays()`          | `GET /v1/special-days`           | **not implemented yet**   |
| Create booking | `createBooking(request)`    | `POST /v1/appointments`          | exists                    |

Before switching `USE_MOCK_API` off:

1. Map the final response formats in `frontend/src/app/core/api/booking-response.mapper.ts`. This is
   the only file that needs to know about them.
2. Add a `special-days` endpoint and date-range filtering for appointments on the backend.
3. Allow the public booking site to read occupied slots and create bookings. Today every
   endpoint requires the `admin` role.
4. Provide `patientId` and `examinationId` for new bookings. `CreateAppointmentDto` requires both,
   but the booking site doesn't send them yet (it has no patient login and no examination picker).
5. Enable CORS on the backend for the frontend origin (`http://localhost:4200` in development).

## Testing

```bash
# frontend unit tests (Vitest)
cd frontend && npm test

# backend unit tests and e2e tests (Jest)
cd backend && npm test
cd backend && npm run test:e2e
```
