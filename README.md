# FlowFi - Smart Expense Tracking App

A full-stack expense tracking web application that helps users understand and improve their spending habits.

## 📋 Project Structure

```
flowfi/
├── frontend/              # React.js frontend
│   ├── public/           # Static files
│   ├── src/
│   │   ├── components/   # Reusable components
│   │   ├── pages/        # Page components
│   │   ├── services/     # API calls
│   │   ├── context/      # Context API
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── .env.example
│
├── backend/               # Node.js/Express backend
│   ├── src/
│   │   ├── models/       # MongoDB schemas
│   │   ├── routes/       # API routes
│   │   ├── controllers/  # Business logic
│   │   ├── middleware/   # Custom middleware
│   │   └── index.js      # Server entry point
│   ├── package.json
│   └── .env.example
│
└── README.md             # This file
```

## 🛠️ Tech Stack

### Frontend
- **React.js** - UI framework
- **React Router** - Navigation
- **Tailwind CSS** - Styling
- **Recharts** - Data visualization
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **MongoDB Atlas** - Database
- **JWT** - Authentication
- **Bcryptjs** - Password hashing

## 🚀 Getting Started

### Prerequisites
- Node.js (v14+)
- npm or yarn
- MongoDB Atlas account

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file from `.env.example`:
   ```bash
   cp .env.example .env
   ```

4. Update `.env` with your MongoDB URI and JWT secret:
   ```
   MONGODB_URI=your_mongodb_uri
   JWT_SECRET=your_secret_key
   PORT=5000
   ```

5. Start the server:
   ```bash
   npm run dev
   ```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file from `.env.example`:
   ```bash
   cp .env.example .env
   ```

4. Start the development server:
   ```bash
   npm start
   ```

The frontend will run on `http://localhost:3000`

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Expenses
- `GET /api/expenses` - Get all expenses (requires auth)
- `POST /api/expenses` - Create expense (requires auth)
- `PUT /api/expenses/:id` - Update expense (requires auth)
- `DELETE /api/expenses/:id` - Delete expense (requires auth)

### Categories
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create category

## ✨ Features (MVP Phase 1)

- ✅ User authentication (register/login)
- ✅ Add/edit/delete expenses
- ✅ Expense categories
- ✅ Dashboard with charts
- ✅ Basic budget tracking

## 📝 Future Enhancements

- Monthly budget tracking with alerts
- Receipt uploads (Cloudinary integration)
- Expense analytics and insights
- Recurring expenses
- Multi-currency support
- Export to CSV/PDF

## 📄 License

MIT License

## 👤 Author

Your Name

---

**Built with ❤️ for better expense management**
