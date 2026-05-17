# TaskFlow AI 🚀

TaskFlow AI is a full-stack AI-powered task management application that helps users organize projects, manage tasks, and automatically generate prioritized tasks from high-level goals.

## ✨ Features

* 🔐 User Authentication (Register/Login)
* 📁 Project Management
* ✅ Task CRUD Operations
* 🎯 Priority Levels (Low, Medium, High)
* 🤖 AI Task Generator
* 📊 Dashboard for Task Tracking
* 🗄️ PostgreSQL Database
* 🌐 RESTful API
* 📱 Responsive User Interface

## 🤖 AI Task Generator

Enter a goal such as:

> Build a login system

TaskFlow AI automatically generates actionable tasks like:

* Design login UI
* Create authentication API
* Add JWT login
* Validate user credentials
* Test authentication

Each generated task is automatically assigned realistic priorities.

## 🛠️ Tech Stack

### Frontend

* React
* TypeScript
* Tailwind CSS
* Axios

### Backend

* Node.js
* Express.js

### Database

* PostgreSQL

### Authentication

* JWT (JSON Web Tokens)

## 📂 Project Structure

```text
TaskFlow-AI/
├── backend/
├── frontend/
├── .gitignore
└── README.md
```

## ⚙️ Installation

### Clone the Repository

```bash
git clone https://github.com/SnehaMukherjee18502/TaskFlow-AI.git
cd TaskFlow-AI
```

### Backend Setup

```bash
cd backend
npm install
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

## 🔐 Environment Variables

Create a `.env` file in the backend folder and add:

```env
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

## 🚀 Future Improvements

* Real AI integration using OpenAI or Gemini
* Drag and drop task management
* Email reminders
* Team collaboration
* Calendar integration

## 👩‍💻 Author

**Sneha Mukherjee**

* GitHub: https://github.com/SnehaMukherjee18502

## ⭐ Show Your Support

If you like this project, please give it a star on GitHub!
