# 🚀 Live Blog Backend

## 📌 Project Overview

This is a backend API for a Live Blog application built using **Node.js, Express, MongoDB Atlas, and Mongoose**.

The project demonstrates:

* CRUD operations
* Cloud database integration
* Object Data Modeling using Mongoose
* Relationships using `.populate()`

---

## 🛠 Tech Stack

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* Postman (for testing)

---

## ⚙️ Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/live-blog-backend.git
cd live-blog-backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create `.env` file

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

### 4. Run the server

```bash
npx nodemon server.js
```

---

## 📡 API Endpoints

### 👤 Users

* **POST** `/users` → Create a user

### 📝 Posts

* **POST** `/posts` → Create a post
* **GET** `/posts` → Get all posts
* **GET** `/posts/:id` → Get single post
* **DELETE** `/posts/:id` → Delete post
* **GET** `/posts/top` → Top 3 recent posts

---

## 🔗 Features

* ✅ MongoDB Atlas cloud database
* ✅ Mongoose schemas & models
* ✅ Relationships using `populate()`
* ✅ Async/Await handling
* ✅ RESTful API

---

## 🧪 Testing

Tested using **Postman** with JSON requests.

---

## ☁️ Database

MongoDB Atlas is used for cloud storage.
Data is verified via the Atlas dashboard.

---

## 📹 Demo

Includes:

* Postman CRUD operations
* MongoDB Atlas data verification

---

## ⚠️ Security Note

`.env` file is excluded from GitHub to protect database credentials.

---

## 👩‍💻 Author

Tanishka
