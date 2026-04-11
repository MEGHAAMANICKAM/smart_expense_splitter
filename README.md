# 🏦 SplitMate

**SplitMate** is a polished expense splitting web application built for small groups and friend circles. The app supports user authentication, group creation, expense tracking, and automatic settlement suggestions using a modern responsive UI.

## 📌 Overview

- **Backend**: Node.js + Express
- **Frontend**: Vanilla HTML/CSS/JavaScript
- **Database**: MongoDB Atlas with Mongoose
- **Authentication**: JWT + bcrypt password hashing
- **Hosting**: Render / Vercel compatible

## 🚀 Key Features

- Secure **signup/login** flow
- Create expense **groups** and maintain member lists
- Add and track **shared expenses** per group
- Automatic **expense split and settlement** calculations
- Responsive UI with modern styling
- Cloud-ready deployment support

## 📦 Tech Stack

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs
- Vanilla JavaScript
- HTML / CSS
- Lucide icons

## 🧩 Project Structure

```text
smart-expense-splitter/
├── middleware/          # JWT middleware
│   └── auth.js
├── models/              # Database schemas
│   ├── Group.js
│   └── User.js
├── routes/              # API routes
│   ├── auth.js
│   └── groups.js
├── index.html           # Main authenticated UI
├── login.html           # Login page
├── signup.html          # Signup page
├── app.js               # Frontend application logic
├── styles.css           # Global styles
├── server.js            # Express server entrypoint
├── package.json         # Project manifest
├── vercel.json          # Vercel deployment config
└── .env                 # Local environment variables
```

## 🔧 Local Development

### Requirements

- Node.js v14+ or later
- npm
- MongoDB Atlas account

### Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file in the project root with:

```dotenv
MONGODB_URI=your-mongodb-atlas-connection-string
JWT_SECRET=your-strong-secret
PORT=5000
NODE_ENV=development
```

> Do not commit `.env` to source control.

### Run locally

```bash
npm start
```

Then visit:

```text
http://localhost:5000
```

### Development with auto reload

```bash
npm run dev
```

## 🌐 Production Deployment

### Recommended: Render

Render is the simplest production option for this Express app.

#### Render settings

- Service type: **Web Service**
- Root directory: `./`
- Build command: **leave empty**
- Start command: `npm start`
- Environment variables:
  - `MONGODB_URI`
  - `JWT_SECRET`
  - `NODE_ENV=production`

### Alternative: Vercel

This repository already includes `vercel.json` for Vercel deployment via serverless Node.

#### Vercel settings

- Build Command: **leave empty**
- Output Directory: **leave empty**
- Environment Variables:
  - `MONGODB_URI`
  - `JWT_SECRET`

> Vercel runs the Express app through `server.js` directly, so there is no custom start command required.

## 🔑 API Reference

### Auth

- `POST /api/auth/signup` — register a new user
- `POST /api/auth/login` — authenticate and return a JWT

### Groups

- `GET /api/groups` — list groups for authenticated user
- `POST /api/groups` — create a new group
- `GET /api/groups/:groupId` — get details for one group
- `POST /api/groups/:groupId/expense` — add an expense to a group
- `DELETE /api/groups/:groupId` — delete a group

> Protected endpoints require `Authorization: Bearer <token>` in the request header.

## ✅ Deployment Checklist

- [ ] Add `MONGODB_URI` in deployment environment
- [ ] Add `JWT_SECRET` in deployment environment
- [ ] Confirm `.env` is excluded from Git
- [ ] Verify MongoDB Atlas cluster allows connection from your deployment host
- [ ] Deploy and test login/signup flows

## 🛠 Troubleshooting

### CORS / localhost errors

In production, the frontend must not call `http://localhost:5000`. Use relative API paths instead.

### Common fixes

- Ensure `JWT_SECRET` is consistent across deployment
- Ensure MongoDB credentials are correct
- Check logs for connection or token validation errors
- Clear browser localStorage if auth state is stale

## 🔒 Security Notes

- Passwords are hashed with bcrypt
- JWT tokens are used for session authentication
- Sensitive configuration is stored in environment variables
- Do not include secrets in source control

## 📄 License

MIT License

## 📬 Contact

For issues, you can open a repository issue or verify config details in MongoDB and Express documentation.