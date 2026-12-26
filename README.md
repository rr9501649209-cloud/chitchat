# ChitChat 💬

ChitChat is a simple messaging web application built using **Node.js, Express.js, MongoDB, Mongoose, and EJS**. It allows users to create, view, edit, and delete chat messages through a clean and interactive interface.

## 🚀 Features

- **Create Chats:** Add new messages with sender, receiver, and message content.
- **View Chats:** Display all stored chat messages.
- **Edit Chats:** Update existing messages.
- **Delete Chats:** Remove messages from the database.
- **MongoDB Integration:** Store and manage chat data using MongoDB and Mongoose.
- **EJS Templating:** Dynamically render pages using EJS.

## 🛠️ Tech Stack

- **Backend:** Node.js, Express.js
- **Frontend:** HTML, CSS, EJS
- **Database:** MongoDB
- **ODM:** Mongoose
- **Method Handling:** Method-Override

## 📂 Project Structure

```text
ChitChat/
│
├── models/
│   └── chat.js
│
├── public/
│   ├── editstyle.css
│   ├── homestyle.css
│   └── newstyle.css
│
├── views/
│   ├── edit.ejs
│   ├── home.ejs
│   └── new.ejs
│
├── .gitignore
├── index.js
├── init.js
├── package.json
├── package-lock.json
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/ChitChat.git
```

### 2. Navigate to the project directory

```bash
cd ChitChat
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start MongoDB

Make sure your MongoDB server is running locally.

### 5. Initialize the database (if required)

```bash
node init.js
```

### 6. Run the application

```bash
node index.js
```

Open your browser and visit:

```text
http://localhost:8080
```

## 📚 Learning Outcomes

While building this project, I practised:

- Implementing CRUD operations using Express.js.
- Connecting Node.js with MongoDB using Mongoose.
- Creating and managing RESTful routes.
- Rendering dynamic webpages using EJS.
- Handling form submissions and HTTP methods.
- Organizing a Node.js project using models, views, and public assets.

## 👨‍💻 Author

**Rishav Raj**

IT Student | Web Developer

---
