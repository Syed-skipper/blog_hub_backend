📘 API Documentation – bloghub-backend
🌐 Base URL
http://<your-domain-or-localhost>/api

🔐 Authentication
Most routes require a valid JWT in the Authorization header:
Authorization: Bearer <access-token>

📁 Endpoints
🔸 Auth Routes
Method	Endpoint	Description
POST	/auth/register	Register a new user
POST	/auth/login	Login user & get token

📝 POST /auth/register
Request Body:
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
Response:
201 Created: User object
400 Bad Request: Missing fields or email exists

📝 POST /auth/login
Request Body:
{
  "email": "john@example.com",
  "password": "password123"
}
Response:
200 OK: { token, user }
400 Bad Request: Invalid credentials
404 Not Found: User not found

📄 Blog Routes (Protected)
All routes require Authorization: Bearer <token>

Method	Endpoint	Description
GET	/blog/	Get all blogs
GET	/blog/:id	Get blogs by author ID
POST	/blog/	Create a blog
PUT	/blog/:id	Edit a blog
DELETE	/blog/:id	Delete a blog

📝 GET /blog/
Returns all blog posts, sorted by creation date.

📝 GET /blog/:id
Returns blogs written by a specific author (id = user ID).

📝 POST /blog/
Query Param:
user_id: ID of the author
Request Body:
{
  "title": "My Blog",
  "content": "Content goes here"
}
Response: 201 Created with success message

📝 PUT /blog/:id
Request Body:
{
  "title": "Updated Title",
  "content": "Updated content",
  "author": "user_id"
}
Response: 200 OK

📝 DELETE /blog/:id
Response: 204 No Content

👤 User Routes (Protected)
Method	Endpoint	Description
GET	/user/:id	Get user by ID

📝 GET /user/:id
Returns user details for given ID.

🧪 Testing
To run tests:
npm run test

📦 Installation
npm install
🚀 Usage
node index.js
🛡️ License
ISC License

