# Bun Stack

A full-stack framework built with Bun using a NestJS-like folder structure.

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) installed on your system

### Installation

```bash
bun install
```

### Running the Application

```bash
bun run dev
```

The server will start on `http://localhost:3000`.

## Project Structure

```
src/
├── main.ts              # Application entry point
├── app.module.ts        # Root module
├── app.controller.ts    # Root controller
├── app.service.ts       # Root service
├── common/              # Shared utilities
│   ├── router.ts        # Custom router
│   ├── decorators.ts    # Decorators
│   ├── interceptors.ts  # Interceptors
│   └── middleware.ts    # Middleware
└── users/               # Example feature module
    ├── users.module.ts
    ├── users.controller.ts
    └── users.service.ts
```

## API Endpoints

- `GET /` - Welcome message
- `GET /health` - Health check
- `GET /users` - Get all users
- `GET /users/:id` - Get user by ID
- `POST /users` - Create a new user
- `PUT /users/:id` - Update a user
- `DELETE /users/:id` - Delete a user

## License

MIT
