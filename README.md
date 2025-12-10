Blog API – Partrnr Network Task

This is a simple RESTful Blog API built using **Node.js**, **Express**, **Sequelize**, and **MySQL**.  
It allows you to manage **Authors** and **Posts**, demonstrating:

- CRUD operations  
- One-to-many database relationships  
- Nested routes (`/authors/:id/posts`)  
- Sequelize associations  
- Clean project structure following standard API architecture  

This project fulfills all requirements of the **Partrnr Network – Backend Development Task**.

---

1. Project Setup Instructions

## **🔧 Requirements**
Make sure you have installed:

- **Node.js** (v16+ recommended)  
- **MySQL Server**  
- Postman or Thunder Client (optional for testing)  

---

## ** Step 1 — Clone the Repository**
```
git clone https://github.com/YOUR_USERNAME/blog-api.git
cd blog-api
```

---

## ** Step 2 — Install Dependencies**
```
npm install
```

---

## ** Step 3 — Configure MySQL Database**
Create a MySQL database:

```
CREATE DATABASE blogdb;
```

Update `/config/db.js` with your database credentials:

```js
const sequelize = new Sequelize("blogdb", "root", "YOUR_PASSWORD", {
  host: "localhost",
  dialect: "mysql",
});
```

---

## ** Step 4 — Start the Server**

### Run normally:
```
node app.js
```

### OR use Nodemon:
```
npx nodemon
```

Expected output:
```
Database synced
Server running on port 3000
```

---

#  **2. Project Folder Structure**
```
blog-api/
 ├── app.js
 ├── config/
 │    └── db.js
 ├── controllers/
 │    ├── authorController.js
 │    └── postController.js
 ├── models/
 │    ├── Author.js
 │    └── Post.js
 ├── routes/
 │    ├── authorRoutes.js
 │    └── postRoutes.js
 ├── package.json
 └── README.md
```

---

#  **3. API Documentation**

Below is a complete, easy-to-follow description of all API endpoints.

---

#  **AUTHOR ROUTES**

---

## ** Create Author**
### `POST /authors`

**Body:**
```json
{
  "name": "John Doe",
  "email": "john@gmail.com"
}
```

**Response:**
```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@gmail.com"
}
```

---

## ** Get All Authors**
### `GET /authors`

---

## ** Get Author by ID**
### `GET /authors/:id`

---

## ** Update Author**
### `PUT /authors/:id`

**Body:**
```json
{
  "name": "Updated Name"
}
```

---

## ** Delete Author**
### `DELETE /authors/:id`

**Response:**
```json
{ "message": "Author deleted" }
```

---

## ** Get All Posts by an Author**
### `GET /authors/:id/posts`

**Example Response:**
```json
[
  {
    "id": 3,
    "title": "My First Blog",
    "content": "Content here...",
    "author_id": 1,
    "Author": {
      "name": "John Doe",
      "email": "john@gmail.com"
    }
  }
]
```

---

#  **POST ROUTES**

---

## ** Create Post**
### `POST /posts`

**Body:**
```json
{
  "title": "My Post",
  "content": "Hello world!",
  "author_id": 1
}
```

---

## ** Get All Posts**
### `GET /posts`

Returns post + author details.

---

## ** Get Post by ID**
### `GET /posts/:id`

---

## ** Update Post**
### `PUT /posts/:id`

---

## ** Delete Post**
### `DELETE /posts/:id`

---

#  **4. Database Schema + ERD**

The Blog API uses **two tables**: `Author` and `Post`.

---

## ** Author Table**

| Field   | Type      | Description                        |
|---------|-----------|------------------------------------|
| id      | INT (PK)  | Unique author ID                   |
| name    | STRING    | Author's full name                 |
| email   | STRING    | Unique email address               |

---

## ** Post Table**

| Field      | Type      | Description                            |
|------------|-----------|----------------------------------------|
| id         | INT (PK)  | Unique post ID                         |
| title      | STRING    | Blog post title                        |
| content    | TEXT      | Blog post content                      |
| author_id  | INT (FK)  | References Author(id)                  |

---

#  **ERD – Entity Relationship Diagram**

```
+-------------+        1      ∞        +-------------+
|   Author    |------------------------>|    Post     |
+-------------+                         +-------------+
| id (PK)     |                         | id (PK)     |
| name        |                         | title       |
| email       |                         | content     |
+-------------+                         | author_id   |
                                        +-------------+
```

### ✔ One Author → Many Posts  
### ✔ Cascade delete enabled  

---

#  **5. Testing the API (Postman / Thunder Client)**

Use:

```
POST    /authors
GET     /authors
GET     /authors/:id
PUT     /authors/:id
DELETE  /authors/:id
GET     /authors/:id/posts

POST    /posts
GET     /posts
GET     /posts/:id
PUT     /posts/:id
DELETE  /posts/:id
