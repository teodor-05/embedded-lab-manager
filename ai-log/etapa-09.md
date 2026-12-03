# Stage 9: AI log

## Tools
- Gemini

## Conversations
<link_share_conversatie> (Building a custom Express backend)

## Key requests
### 1. Creating the Express server and routes
- Asked: How to replace json-server with a custom Node.js/Express backend for my components.
- Got: The full code for `server.js`, `app.js`, and `routes/components.js` with GET, POST, PATCH, and DELETE routes.
- Changed or rejected: Kept as suggested. The routes handle the 5 required operations and return the correct HTTP status codes (200, 201, 204, 400, 404).

### 2. Validation and CORS
- Asked: How to validate incoming data and fix browser CORS blocks.
- Got: A `validation.js` file checking the exact fields (`name`, `type`, `project`, `allocated`) and the `cors()` middleware setup in `app.js` using `CORS_ORIGIN`.
- Changed or rejected: Kept as suggested.

### 3. Updating the Frontend
- Asked: What needs to change in the React app?
- Got: Updated `api.js` to extract the `error` message from the backend's JSON response, and instructions to delete `db.json` and `json-server` from `package.json`.
- Changed or rejected: Kept as suggested.

## What I learned / what did not work
I learned how to build a RESTful API from scratch using Express. I understood the importance of server-side validation, as the API can be accessed directly via tools like `curl` bypassing the frontend form. I also learned about CORS (Cross-Origin Resource Sharing) and why the backend must explicitly allow requests from the frontend's origin (port 5173).