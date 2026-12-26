# ChitChat 

ChitChat is a beginner-friendly messaging web application built using **Node.js, Express.js, EJS, and MongoDB**. It allows users to create, view, update, and delete chat messages through a simple and interactive interface.

##  Features

- **Create Messages:** Add new messages with sender, receiver, and message details.
- **View Messages:** Display all available chats.
- **Edit Messages:** Update existing chat messages.
- **Delete Messages:** Remove messages when they are no longer needed.
- **Timestamps:** Display the date and time when messages were created.
- **Responsive Interface:** Simple and clean user interface.

##  Tech Stack

- **Frontend:** HTML, CSS, EJS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **ODM:** Mongoose
- **HTTP Method Handling:** Method-Override

##  Project Structure

```text
ChitChat/
│
├── models/
│   └── chat.js
│
├── public/
│   └── style.css
│
├── views/
│   ├── index.ejs
│   ├── new.ejs
│   └── edit.ejs
│
├── index.js
├── package.json
├── package-lock.json
└── README.md
```

##  Installation and Setup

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

### 4. Configure MongoDB

Make sure MongoDB is running locally, or configure your MongoDB connection URI.

If your application uses environment variables, create a `.env` file and add the required database configuration.

### 5. Start the application

```bash
node index.js
```

Or, if you have a development script configured:

```bash
npm start
```

Open your browser and visit:

```text
http://localhost:8080
```

##  Learning Outcomes

Through this project, I practised:

- Building server-side applications using Express.js.
- Implementing CRUD operations.
- Connecting Node.js applications with MongoDB using Mongoose.
- Working with EJS templates and dynamic rendering.
- Handling HTTP methods such as GET, POST, PATCH, and DELETE.
- Using middleware and handling form submissions.

## 👨‍💻 Author

**Rishav Raj**

IT Student | Web Developer

---

⭐ If you find this project interesting, feel free to explore the repository!
