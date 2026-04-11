# 🏦 SplitMate - Expense Splitter

A modern web app to split expenses easily with your friends. Built with Node.js, Express, MongoDB, and vanilla JavaScript.

## ✨ Features

- 🔐 **User Authentication**: Secure signup and login with JWT
- 💰 **Expense Management**: Create groups and track expenses
- 📊 **Smart Settlement**: Automatically calculate who owes whom
- 🎨 **Beautiful UI**: Glass morphism design with dark theme
- 📱 **Responsive**: Works on desktop and mobile
- ☁️ **Cloud Database**: MongoDB Atlas for easy deployment

## 🚀 Quick Setup

### Prerequisites

- Node.js (v14+)
- npm
- MongoDB Atlas account (free tier available)

### Step 1: Get MongoDB Connection String

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account (if you don't have one)
3. Create a new project and cluster
4. Click "Connect" → "Drivers" → "Node.js"
5. Copy the connection string
6. Replace `<password>` with your database password

### Step 2: Setup Environment Variables

1. Open `.env` file in the project root
2. Replace `MONGODB_URI` with your MongoDB connection string
3. Change `JWT_SECRET` to a random secure string (e.g., use [randomkeygen.com](https://randomkeygen.com))

Example `.env`:
```
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/expense_splitter?retryWrites=true&w=majority
JWT_SECRET=your-super-secret-key-change-this
PORT=5000
NODE_ENV=development
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Start the Server

```bash
npm start
```

The server will run on `http://localhost:5000`

For development with auto-reload:
```bash
npm run dev
```

### Step 5: Access the App

- Open browser → `http://localhost:5000`
- Sign up for a new account
- Create groups and start splitting expenses!

## 📁 Project Structure

```
smart-expense-splitter/
├── models/              # Database schemas
│   ├── User.js
│   └── Group.js
├── routes/              # API endpoints
│   ├── auth.js          # Login/Signup
│   └── groups.js        # Groups & Expenses
├── middleware/          # Custom middleware
│   └── auth.js          # JWT verification
├── login.html           # Login page
├── signup.html          # Signup page
├── index.html           # Main app
├── app.js               # Frontend logic
├── styles.css           # CSS styles
├── server.js            # Express server
├── package.json         # Dependencies
└── .env                 # Configuration (create this)
```

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new account
- `POST /api/auth/login` - Login user

### Groups
- `GET /api/groups` - Get all user groups
- `POST /api/groups` - Create new group
- `GET /api/groups/:groupId` - Get single group
- `POST /api/groups/:groupId/expense` - Add expense
- `DELETE /api/groups/:groupId` - Delete group

All endpoints (except auth) require `Authorization: Bearer <token>` header

## 🌐 Deployment

### Deploy to Vercel (Frontend + Backend)

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Connect your GitHub repository
4. Add environment variables in Vercel dashboard
5. Deploy!

### Deploy Backend to Railway or Render

1. **Railway**:
   - Connect GitHub repo to Railway
   - Add MongoDB URL from your cluster
   - Deploy automatically

2. **Render**:
   - Go to [render.com](https://render.com)
   - Create new Web Service from GitHub
   - Add environment variables
   - Deploy!

## 🛠️ Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (jsonwebtoken), bcryptjs
- **Frontend**: Vanilla JavaScript, HTML, CSS
- **Icons**: Lucide Icons
- **Styling**: CSS Glass Morphism

## 📝 Usage Tips

1. **Create a Group**: Enter group name and members (comma-separated)
2. **Add Expenses**: Select group → Add expense details
3. **View Settlements**: App automatically calculates who owes whom
4. **Settle Up**: Clear all expenses after settling up with friends

## 🔒 Security

- Passwords are hashed using bcryptjs
- JWTs expire after 7 days
- All sensitive data stored in `.env` (never commit this!)
- MongoDB Atlas encryption support available

## 📞 Troubleshooting

### "Connection error"
- Make sure MongoDB connection string is correct
- Check if server is running (`npm start`)
- Verify `.env` file has correct values

### "Invalid token"
- Clear browser localStorage
- Logout and login again
- Check if JWT_SECRET matches in `.env`

### Port already in use
```bash
# Kill process on port 5000 (Windows)
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Or change PORT in .env
```

## 📄 License

MIT License - Feel free to use and modify!

## 🤝 Support

For issues or questions, check the MongoDB and Express documentation:
- [MongoDB Docs](https://docs.mongodb.com)
- [Express Docs](https://expressjs.com)
