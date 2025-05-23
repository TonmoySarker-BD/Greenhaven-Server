# 🌿 Garden Heaven Backend

### 🚀 Live Backend URL: [https://garden-heaven-server.vercel.app/](https://garden-heaven-server.vercel.app/)

This is the backend service for the **Green Haven** gardening community platform. It is built with Node.js, Express.js, and MongoDB, and provides RESTful APIs to manage tips, gardeners, events, and community projects.

---

## 📦 Technologies Used

### Backend:
- **Node.js** – JavaScript runtime for the server.
- **Express.js** – Fast, unopinionated web framework.
- **MongoDB** – NoSQL database for flexible data storage.
- **Firebase** – Hosting and authentication support.
- **dotenv** – To manage environment variables.

---

## 📁 Project Structure

```
├── index.js (main server file)
├── .env (environment configuration)
└── package.json
```

---

## 🌐 API Endpoints

### 🔹 Root
- `GET /`  
  ➤ Returns a basic message to confirm the server is running.

---

### 🔹 Events
- `GET /events`  
  ➤ Fetch all gardening events.

---

### 🔹 Community Projects
- `GET /community-projects`  
  ➤ Fetch 3 random community garden projects.

---

### 🔹 Gardeners
- `GET /gardeners`  
  ➤ Retrieve all registered gardeners.  
- `GET /featured-gardeners`  
  ➤ Fetch 6 random active gardeners.

---

### 🔹 Tips
- `GET /tips`  
  ➤ Fetch all gardening tips.  
- `GET /trending-tips`  
  ➤ Fetch top 6 tips sorted by the number of likes.  
- `GET /tips/:id`  
  ➤ Fetch a single tip by its ID.  
- `POST /tips`  
  ➤ Submit a new gardening tip.  
- `PUT /tips/:id`  
  ➤ Update an existing tip by ID.  
- `DELETE /tips/:id`  
  ➤ Delete a tip by ID.  
- `PATCH /tips/:id/like`  
  ➤ Increment the "likes" count of a tip.

---

## 🛠 Setup Instructions

1. Clone the repository:
```bash
git clone https://github.com/TonmoySarker-BD/garden-heaven-backend.git
cd garden-heaven-backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file with your MongoDB credentials:
```
DB_USER=your_db_user
DB_PASS=your_db_password
```

4. Start the server:
```bash
node index.js
```

5. For local MongoDB connection, uncomment the line:
```javascript
await client.connect();
```

---

## 📌 Notes

- The backend is deployed on **Vercel**, so the MongoDB connection line (`await client.connect()`) should be commented out during deployment.
- Make sure to secure your environment variables when deploying.

---

## 🪴 License

Open-source and available under the [MIT License](LICENSE).

---

**Happy Gardening with Garden Heaven!**
