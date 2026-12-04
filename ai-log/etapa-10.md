# Stage 10: AI log

## Tools
- Gemini

## Conversations
<link_share_conversatie> (Migrating from in-memory array to MariaDB with Docker)

## Key requests
### 1. Database Schema and Docker
- Asked: How to move the data to a MariaDB database running in Docker and create the schema for my components and projects.
- Got: A `docker-compose.yml` configuration and a `schema.sql` file defining the `users`, `projects`, and `components` tables. The components table uses `ENUM` for the type, `BOOLEAN` for the allocated status, and a `FOREIGN KEY` to the projects table (`ON DELETE SET NULL`).
- Changed or rejected: Kept as suggested.

### 2. Backend Integration
- Asked: How to connect the Express server to MariaDB and update the routes.
- Got: A `db.js` file using `mysql2/promise` to create a connection pool, and updated `components.js` routes. The routes now use parameterized queries (`?`) to prevent SQL injection and a `LEFT JOIN` to fetch the project name for each component. Added `.env` for secure credential storage.
- Changed or rejected: Kept as suggested.

### 3. Frontend Form and UI Updates
- Asked: How to reuse the form for both adding and editing, and how to update the component card.
- Got: Updated `ComponentForm.jsx` to accept `initial` values and an `onSubmit` prop, handling both POST and PATCH. Updated `ComponentCard.jsx` to render the `project_name` fetched via the backend JOIN.
- Changed or rejected: Kept as suggested. Fixed a minor rendering bug related to the `TYPES` constant formatting by passing `t.value || t` in the mapping.

## What I learned / what did not work
I learned how to write SQL schemas with relationships (foreign keys) and how to manage a MariaDB instance locally using Docker Compose. I also understood the critical importance of parameterized queries in Node.js to prevent SQL injection attacks. In React, I learned how to reuse a single form component for different CRUD operations by passing initial state and submission handler functions via props.