# 🐾 HNG 13 Backend — Stage 0 Task: Dynamic Profile Endpoint

## 🚀 Overview

This project is my submission for the **HNG 13 Internship (Backend Track) — Stage 0 Task**.
It’s a simple RESTful API that returns my profile information along with a **random cat fact** fetched dynamically from the [Cat Facts API](https://catfact.ninja/fact).

Every request to the `/me` endpoint provides:

* My personal details (email, name, stack)
* The current UTC timestamp (in ISO 8601 format)
* A fresh cat fact from an external API 🐱

---

## 🧠 Features

* **Dynamic Data:** Fetches a new cat fact on each request
* **Real-time Timestamp:** Returns current UTC time for every call
* **Error Handling:** Handles external API errors gracefully
* **Rate Limiting:** Prevents excessive requests (100 requests per 15 minutes)
* **CORS Enabled:** Allows cross-origin access
* **Lightweight & Fast:** Built with Express.js and Axios

---

## 📦 Tech Stack

* **Node.js**
* **Express.js**
* **Axios**
* **express-rate-limit**
* **CORS**

---

## 🧰 Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/<your-username>/<your-repo-name>.git
cd <your-repo-name>
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run the Server

```bash
npm run start
```

By default, the server runs on **[http://localhost:5000](http://localhost:5000)**

You can also specify a custom port:

```bash
PORT=8080 npm run start
```

---

## 🌐 API Endpoint

### **GET /me**

**Example Request:**

```bash
curl http://localhost:5000/me
```

**Example Response:**

```json
{
  "status": "success",
  "user": {
    "email": "josephhensh2000@gmail.com",
    "name": "Henshaw Joseph Essien",
    "stack": "Node.js/Express"
  },
  "timestamp": "2025-10-16T09:22:34.178Z",
  "fact": "Cats can make over 100 different vocal sounds."
}
```

---

## ⚠️ Error Handling

If the external Cat Facts API fails, the server responds with:

```json
{
  "status": "error",
  "message": "Failed to fetch data successfully"
}
```

---

## 🧩 Environment Variables

This project doesn’t require any sensitive environment variables,
but you can optionally set a custom port:

| Variable | Description        | Default |
| -------- | ------------------ | ------- |
| `PORT`   | Server port number | `5000`  |

---

## 🪄 Lessons Learned

This task helped me strengthen my understanding of:

* Building **RESTful APIs** with Express
* **Consuming external APIs** using Axios
* Working with **asynchronous operations and error handling**
* Generating **dynamic timestamps**
* Applying **rate limiting and CORS** for production readiness

---

## 🧑‍💻 Author

**Henshaw Joseph Essien**
📧 [josephhensh2000@gmail.com](mailto:josephhensh2000@gmail.com)
💻 Stack: Node.js / Express
🔗 [HNG 13 Backend Track](https://hng.tech/internship)

---

## 🐈 Acknowledgment

Thanks to the HNG 13 team for the opportunity to learn, grow, and showcase backend development skills.

> “Code, Learn, Repeat — just like cats nap, wake, and purr again.” 😸
