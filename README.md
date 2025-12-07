# MongoDB CRUD REST API (MVC Architecture)

A simple RESTful API built with Express.js and MongoDB (Mongoose), following the MVC (Model-View-Controller) architecture. This project demonstrates how to structure a Node.js backend for scalable CRUD operations.

---

## Features

- **CRUD Operations**: Create, Read, Update, Delete users in MongoDB.
- **MVC Structure**: Separation of concerns for maintainability.
- **Express.js**: Fast, minimalist web framework.
- **Mongoose**: Elegant MongoDB object modeling.

---

## Folder Structure

```
002mongodb/
│
├── controllers/
│   └── user.js         # Controller logic for user CRUD
├── models/
│   └── user.js         # Mongoose schema/model for User
├── routes/
│   └── user.js         # Express router for user endpoints
├── views/              # (Optional) For server-side rendering
│
├── index.js            # Entry point, sets up Express and MongoDB
├── package.json        # Project metadata and dependencies
```

---

## How MVC Works Here

- **Model** (`models/user.js`):  
  Defines the User schema and interacts with MongoDB.

- **Controller** (`controllers/user.js`):  
  Contains business logic for each endpoint (fetch, create, update, delete users).

- **Router** (`routes/user.js`):  
  Maps HTTP requests to controller functions.

- **App Entry** (`index.js`):  
  Initializes Express, connects to MongoDB, and mounts routers.

---

## CRUD Endpoints

| Method | Endpoint         | Description       |
| ------ | ---------------- | ----------------- |
| GET    | `/api/users`     | Get all users     |
| GET    | `/api/users/:id` | Get user by ID    |
| POST   | `/api/users`     | Create a new user |
| PATCH  | `/api/users/:id` | Update user by ID |
| DELETE | `/api/users/:id` | Delete user by ID |

---

## Example User Schema

```js
{
  firstName: String,   // required
  lastName: String,
  email: String,       // required, unique
  jobTitle: String,
  gender: String
}
```

---

## How to Run

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start MongoDB locally** (default: `mongodb://127.0.0.1:27017/mongo_restapi`).

3. **Start the server:**

   ```bash
   npm start
   ```

4. **Test endpoints** using Postman, cURL, or any HTTP client.

---

## Example Requests

**Create User**

```bash
curl -X POST http://localhost:8000/api/users \
  -H "Content-Type: application/json" \
  -d '{"firstName":"John","lastName":"Doe","email":"john@example.com","gender":"Male","jobTitle":"Developer"}'
```

**Get All Users**

```bash
curl http://localhost:8000/api/users
```

**Update User**

```bash
curl -X PATCH http://localhost:8000/api/users/<user_id> \
  -H "Content-Type: application/json" \
  -d '{"jobTitle":"Senior Developer"}'
```

**Delete User**

```bash
curl -X DELETE http://localhost:8000/api/users/<user_id>
```

---

## Project Highlights

- **MVC Pattern**: Clean separation for scalability.
- **Mongoose**: Schema validation and easy queries.
- **Express Router**: Modular route handling.
- **Error Handling**: Basic error responses for missing users or bad requests.

---
