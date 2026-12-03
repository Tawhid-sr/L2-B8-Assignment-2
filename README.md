# EventHive — Event & Ticket Booking Platform

EventHive is an event and ticket booking platform where attendees can discover events, reserve tickets, and manage their bookings. Organizers can create and manage their own events, while seat availability and booking prices are handled by the backend.

## Live Demo

[Open EventHive](https://l2-b8-assignment-2.vercel.app/)

## Features

- **Authentication:** User registration and login with password hashing and JWT-based authentication.
- **Role-based access control:** Separate permissions for `attendee` and `organizer` accounts.
- **Event management:** Organizers can create, update, and delete their own events.
- **Event discovery:** Public event listing, event details, and case-insensitive search.
- **Ticket booking:** Authenticated users can reserve tickets while the system checks event dates and available seats.
- **Booking history:** Users can view their own bookings and cancel eligible reservations.
- **Inventory management:** Available seats are adjusted when tickets are booked, cancelled, or event capacity changes.
- **Validation and error handling:** Consistent API responses and centralized error handling.

## Technology Stack

- Node.js
- TypeScript
- Express.js 5
- PostgreSQL
- `pg` (native PostgreSQL driver and connection pool)
- `bcrypt` for password hashing
- `jsonwebtoken` for authentication
- Zod (if used in the implementation) for request validation

## User Roles

| Role | Permissions |
| --- | --- |
| `attendee` | Register, log in, browse/search events, book tickets, view personal bookings, and cancel personal bookings. |
| `organizer` | All attendee permissions except booking tickets for their own events; can also create, update, and delete events they own. |

## Getting Started

### Prerequisites

- Node.js 22.x or 24.x
- npm
- A PostgreSQL database (local PostgreSQL or a hosted provider such as Neon)

### Installation

```bash
# Clone the repository
git clone <your-repository-url>

# Move into the project directory
cd <your-project-directory>

# Install dependencies
npm install
```

### Environment Variables

Create a `.env` file in the project root and configure the following variables:

```env
PORT=5000
DATABASE_URL=postgresql://username:password@host:5432/database_name
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=7d
```

Do not commit your real `.env` file or expose your database credentials and JWT secret.

### Run the Project

Use the scripts defined in `package.json`. A typical TypeScript development setup may use:

```bash
npm run dev
```

For a production build, use the build and start scripts configured in your project:

```bash
npm run build
npm start
```

If your `package.json` uses different script names, run the corresponding scripts from that file.

## API Documentation

### Base URL

For local development:

```text
http://localhost:5000/api/v1
```

The live demo link above is the deployed application URL. The API base URL depends on the backend deployment configuration.

### Authentication

Protected endpoints require a JWT in the `Authorization` header. Both formats are accepted:

```http
Authorization: Bearer <JWT_TOKEN>
```

or

```http
Authorization: <JWT_TOKEN>
```

The token payload contains the authenticated user's `id` and `role`.

### Endpoints Overview

| # | Method | Endpoint | Access | Description |
| --- | --- | --- | --- | --- |
| 1 | `POST` | `/auth/signup` | Public | Register a user |
| 2 | `POST` | `/auth/login` | Public | Log in and receive a JWT |
| 3 | `POST` | `/events` | Organizer | Create an event |
| 4 | `GET` | `/events` | Public | Get all events; supports `?search=` |
| 5 | `GET` | `/events/:id` | Public | Get event details |
| 6 | `PATCH` | `/events/:id` | Event owner | Update an event |
| 7 | `DELETE` | `/events/:id` | Event owner | Delete an event if it has no confirmed bookings |
| 8 | `POST` | `/bookings` | Authenticated | Book event tickets |
| 9 | `GET` | `/bookings` | Authenticated | Get the current user's bookings |
| 10 | `PATCH` | `/bookings/:id/cancel` | Booking owner | Cancel a booking |

All request body keys use `snake_case` where specified.

---

### 1. Register a User

**`POST /api/v1/auth/signup`**

Public endpoint. The `role` field is optional and defaults to `attendee`.

Request body:

```json
{
  "name": "Sarah Connor",
  "email": "sarah@eventhive.com",
  "password": "securePassword123",
  "role": "organizer"
}
```

Success: `201 Created`

Returns the newly registered user's `id`, `name`, `email`, `role`, `created_at`, and `updated_at`. The password is never returned.

Possible errors: `400 Bad Request` for invalid input, `409 Conflict` if the email is already registered.

### 2. Log In

**`POST /api/v1/auth/login`**

Public endpoint.

Request body:

```json
{
  "email": "sarah@eventhive.com",
  "password": "securePassword123"
}
```

Success: `200 OK`

Returns a JWT and the authenticated user's public information.

Possible errors: `400 Bad Request` for invalid input, `401 Unauthorized` for invalid credentials.

### 3. Create an Event

**`POST /api/v1/events`**

Access: `organizer` only. Requires an Authorization header.

Request body:

```json
{
  "title": "TypeScript Advanced Architecture",
  "description": "Deep dive into enterprise TypeScript patterns and modular design.",
  "category": "tech",
  "date": "2026-12-10T10:00:00.000Z",
  "location": "Dhaka Tech Hub",
  "total_seats": 50,
  "price": 1500.00
}
```

Success: `201 Created`

The authenticated organizer is assigned as `organizer_id`. `available_seats` is initialized to `total_seats`.

Possible errors: `400` validation failure, `401` missing/invalid token, `403` insufficient role.

### 4. Get All Events

**`GET /api/v1/events`**

Access: Public.

Optional query parameter:

- `search` — case-insensitive partial search against event titles and descriptions.

Example:

```http
GET /api/v1/events?search=TypeScript
```

Success: `200 OK`

Returns events ordered by newest first when no search term is provided. An empty result is returned as `200 OK` with `data: []`.

### 5. Get an Event by ID

**`GET /api/v1/events/:id`**

Access: Public.

Example:

```http
GET /api/v1/events/1
```

Success: `200 OK`

Returns the event details, including its organizer's `id`, `name`, and `email`.

Possible errors: `400 Bad Request` for an invalid ID, `404 Not Found` if the event does not exist.

### 6. Update an Event

**`PATCH /api/v1/events/:id`**

Access: The organizer who owns the event. Requires an Authorization header.

Updatable fields: `title`, `description`, `category`, `date`, `location`, `total_seats`, and `price`. At least one field must be provided.

Request body example:

```json
{
  "title": "TypeScript Masterclass",
  "total_seats": 60
}
```

Success: `200 OK`

Only supplied fields are updated. When `total_seats` changes, available seats are recalculated by subtracting already-confirmed tickets from the new capacity. Capacity cannot be reduced below the number of confirmed tickets. Changing the event price affects future bookings only; existing booking totals remain unchanged.

Possible errors: `400` invalid input or capacity below tickets sold, `401` missing/invalid token, `403` not the event owner, `404` event not found.

### 7. Delete an Event

**`DELETE /api/v1/events/:id`**

Access: The organizer who owns the event. Requires an Authorization header.

An event cannot be deleted while it has confirmed bookings. If no confirmed bookings exist, the event can be deleted; associated cancelled bookings are removed through the configured cascade behavior.

Success: `200 OK`

```json
{
  "success": true,
  "message": "Event deleted successfully",
  "data": null
}
```

Possible errors: `400` event has confirmed bookings, `401` missing/invalid token, `403` not the event owner, `404` event not found.

### 8. Book Event Tickets

**`POST /api/v1/bookings`**

Access: Authenticated `attendee` or `organizer`. Requires an Authorization header.

Request body:

```json
{
  "event_id": 1,
  "tickets_booked": 2
}
```

Success: `201 Created`

The booking total is calculated by the server using `tickets_booked × event.price`, and the event's available seat count is reduced.

Booking rules:

- The event must exist and must not have already passed.
- An organizer cannot book tickets for their own event.
- The requested ticket quantity must be available.
- The booking is created with `confirmed` status.

Possible errors: `400` invalid input, event already passed, or insufficient seats; `401` missing/invalid token; `403` organizer booking their own event; `404` event not found.

### 9. Get My Bookings

**`GET /api/v1/bookings`**

Access: Any authenticated user. Requires an Authorization header.

Success: `200 OK`

Returns only the authenticated user's bookings, newest first. Each booking includes a nested event object with its `id`, `title`, `date`, and `location`. An empty list is returned as `data: []`.

Possible error: `401 Unauthorized` for a missing or invalid token.

### 10. Cancel a Booking

**`PATCH /api/v1/bookings/:id/cancel`**

Access: The authenticated user who owns the booking. Requires an Authorization header.

Example:

```http
PATCH /api/v1/bookings/1/cancel
```

Success: `200 OK`

The booking status changes to `cancelled`, and its ticket quantity is returned to the event's available seat count.

Cancellation rules:

- The booking must exist and belong to the authenticated user.
- A booking that is already cancelled cannot be cancelled again.
- A booking cannot be cancelled after the event has passed.

Possible errors: `400` invalid ID or event already passed, `401` missing/invalid token, `403` booking belongs to another user, `404` booking not found, `409` booking already cancelled.

---

## Response Format

Successful responses follow this structure:

```json
{
  "success": true,
  "message": "Operation description",
  "data": {}
}
```

Error responses follow this structure:

```json
{
  "success": false,
  "message": "Validation Error",
  "errors": [
    {
      "field": "tickets_booked",
      "message": "Must be at least 1"
    }
  ]
}
```

The `errors` array may be omitted for business-rule errors. Internal stack traces and raw SQL errors should not be exposed to clients.

### HTTP Status Codes

| Status | Meaning |
| --- | --- |
| `200` | Request completed successfully |
| `201` | Resource created successfully |
| `400` | Invalid input or business-rule violation |
| `401` | Missing, malformed, expired, or invalid authentication token |
| `403` | Authenticated user does not have permission |
| `404` | Requested resource does not exist |
| `409` | Duplicate or conflicting resource state |
| `500` | Unexpected server or database error |

## Database Design

The application uses three relational tables:

- **`users`** — account details, unique email, hashed password, role, and timestamps.
- **`events`** — event information, seat inventory, ticket price, and organizer reference.
- **`bookings`** — attendee, event, ticket quantity, calculated total price, booking status, and timestamps.

Database constraints should enforce data integrity, including primary keys, foreign keys, unique email addresses, required fields, and valid seat, price, ticket quantity, and status values.

## Project Architecture

The backend follows a feature-based, layered architecture:

```text
src/
├── app.ts
├── server.ts
├── config/
│   ├── db.ts
│   └── env.ts
├── middleware/
│   ├── auth.middleware.ts
│   └── error.middleware.ts
├── utils/
└── modules/
    ├── auth/
    ├── event/
    └── booking/
```

Each feature module separates responsibilities across routes, controllers, services, and (where used) repositories.

## Security and Business Rules

- Passwords are hashed with bcrypt and are never included in API responses.
- JWT authentication protects private endpoints.
- Role and ownership checks enforce authorization.
- Database operations use parameterized SQL queries through `pg`.
- Ticket prices are calculated by the server, not trusted from the client.
- Seat inventory is updated when bookings are created or cancelled.
- Event capacity cannot be reduced below confirmed ticket sales.
- Events with confirmed bookings cannot be deleted.
- Centralized error handling returns consistent errors without leaking internal details.

## Technical Interview Video

Not included.

---

**Project:** EventHive — Assignment 2  
**Live Demo:** https://l2-b8-assignment-2.vercel.app/
