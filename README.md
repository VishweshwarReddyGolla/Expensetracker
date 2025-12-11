🚀 Smart Expense Tracker

A modern full-stack personal finance tracker built using React, Node.js, Express, and MongoDB, featuring authentication, CRUD operations, filters, sorting, charts, timeline visualization, and a sleek UI with onboarding carousel.

🌐 Live Demo (Coming Soon)

Frontend URL: To be added after Vercel deployment
Backend URL: To be added after Render deployment

✨ Features
🔐 Authentication

JWT-based login & signup

Protected API routes

Secure password hashing (bcrypt)

💸 Expense Management

Add, edit, delete expenses

Categorize spending

Track dates, amounts, notes

Instant updates without refresh

🔍 Search, Filter & Sort

Search by title or notes

Filter by category

Filter by date range

Sort by amount (asc/desc)

Combined filtering for precise results

📊 Visual Analytics

Timeline View (React Chrono)

Optional charts using Recharts (upcoming)

🎠 Onboarding Carousel

React Slick intro slides

Shows only once (localStorage)

Clean dark UI

🧠 Global State

React Context API for managing authentication & user data

💻 Backend API

Secure, REST-based structure:

Method	Endpoint	Description
POST	/api/auth/signup	Create new user
POST	/api/auth/login	Login and receive token
GET	/api/expenses	Get all expenses (search/filter/sort supported)
GET	/api/expenses/:id	Get single expense
POST	/api/expenses	Add new expense
PUT	/api/expenses/:id	Update expense
DELETE	/api/expenses/:id	Delete expense
GET	/api/expenses/summary/totals	Category-wise totals
🧱 Tech Stack
Frontend

React (Vite)

React Context API

Axios

React Slick

React Chrono

Modern CSS / Custom styling

Backend

Node.js

Express.js

MongoDB + Mongoose

JSON Web Tokens

Bcrypt

📁 Folder Structure
ExpenseTracker/
│── backend/
│   ├── server.js
│   ├── routes/
│   ├── models/
│   ├── middleware/
│   ├── config/
│   ├── .env
│   └── package.json
│
│── frontend/
│   └── expense/
│       ├── src/
│       │   ├── components/
│       │   ├── context/
│       │   ├── services/
│       │   ├── App.jsx
│       │   ├── main.jsx
│       │   └── index.css
│       ├── .env.local
│       └── package.json
│
└── README.md

⚙️ Installation & Setup

Clone the project:

git clone https://github.com/VishweshwarReddyGolla/Expensetracker.git
cd Expensetracker

📌 Backend Setup
cd backend
npm install


Create a .env file:

MONGO_URI=mongodb://localhost:27017/expenseDB
JWT_SECRET=your_secret_key
PORT=5000


Run server:

npm run dev

📌 Frontend Setup
cd frontend/expense
npm install


Create .env.local:

VITE_API_URL=http://localhost:5000/api


Start frontend:

npm run dev

🚀 Deployment (Coming Soon)

Backend → Render

Frontend → Vercel

Deployment instructions will be added after hosting.

📝 Future Enhancements

Monthly spending charts

Category color coding

Export expenses to CSV

Budget planning module

Mobile-responsive redesign

🤝 Contributing

Pull requests are welcome!
For major changes, please open an issue to discuss what you’d like to improve.

📄 License

MIT License © 2025 Vishweshwar Reddy Golla
