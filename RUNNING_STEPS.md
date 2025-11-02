# Project Running Steps

Quick guide to install, setup, and run the Dr.Salakki's Skincare website.

## 📋 Prerequisites

- Node.js (v14 or higher) - [Download](https://nodejs.org/)
- npm (comes with Node.js) or yarn
- Code editor (VS Code recommended)

---

## 🚀 Installation Steps

### Step 1: Install Root Dependencies (Backend)

Open terminal in the project root directory and run:

```bash
npm install
```

This installs all backend dependencies including:
- Express server
- Excel file handler (xlsx)
- Authentication libraries
- CORS middleware

### Step 2: Install Frontend Dependencies

```bash
cd frontend
npm install
cd ..
```

This installs all frontend dependencies including:
- React
- Tailwind CSS
- React Router
- Icons library
- HTTP client (Axios)

**Or use the combined command:**
```bash
npm run install-all
```

---

## ⚙️ Environment Setup

### Step 3: Create Environment File

Create a `.env` file in the root directory:

```bash
# In root directory (not in frontend folder)
touch .env
```

Or manually create `.env` file with this content:

```env
PORT=5000
JWT_SECRET=your-secret-key-change-in-production
```

**Important:** Change `JWT_SECRET` to a strong random string in production!

---

## 🗂️ Data Directory Setup

### Step 4: Create Data Directory (Optional)

The `data/` directory will be created automatically when the server runs for the first time. 

Or create it manually:
```bash
mkdir data
```

This folder will store:
- `appointments.xlsx` - All appointment records
- `contacts.xlsx` - Contact form submissions  
- `users.xlsx` - User credentials
- `doctor_report.xlsx` - Exported reports

---

## ▶️ Running the Application

### Option 1: Run Both Frontend & Backend Together (Recommended)

```bash
npm run dev
```

This starts both the backend server (port 5000) and frontend (port 3000) simultaneously.

### Option 2: Run Separately

**Terminal 1 - Backend Server:**
```bash
npm run server
```

**Terminal 2 - Frontend (in a new terminal):**
```bash
npm run client
```

Or manually:
```bash
cd frontend
npm start
```

---

## 🌐 Access the Application

After running, open your browser:

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000
- **Health Check:** http://localhost:5000/api/health

---

## 🔐 Default Login Credentials

**Admin Account:**
- Username: `admin`
- Password: `admin123`

**Doctor Account:**
- Username: `doctor`
- Password: `doctor123`

**⚠️ Security Note:** Change these passwords immediately after first login using the "Change Password" feature in the dashboard!

---

## 📝 Available Scripts

### Root Directory Scripts:

```bash
npm run dev          # Run both frontend and backend
npm run server       # Run backend only (with nodemon)
npm run client       # Run frontend only
npm run install-all  # Install all dependencies (root + frontend)
```

### Frontend Scripts (in frontend/ directory):

```bash
npm start            # Start React development server
npm run build        # Build for production
npm test             # Run tests
```

---

## 🛠️ Troubleshooting

### Port Already in Use

If port 5000 or 3000 is already in use:

**Windows:**
```bash
# Find process using port 5000
netstat -ano | findstr :5000

# Kill process (replace PID with actual process ID)
taskkill /PID <PID> /F
```

**Mac/Linux:**
```bash
# Find and kill process on port 5000
lsof -ti:5000 | xargs kill -9
```

Or change the PORT in `.env` file.

### Excel Files Not Created

- Ensure `data/` directory exists
- Check file permissions
- Run the server and check console for errors
- The files are created automatically on first data write

### Frontend Not Loading

1. Make sure backend is running first
2. Check browser console for errors
3. Verify API proxy is set in `frontend/package.json`:
   ```json
   "proxy": "http://localhost:5000"
   ```

### Authentication Issues

1. Verify `JWT_SECRET` is set in `.env`
2. Clear browser localStorage:
   ```javascript
   // In browser console
   localStorage.clear()
   ```
3. Check backend logs for errors
4. Ensure `data/users.xlsx` exists (created on first run)

### Module Not Found Errors

```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Same for frontend
cd frontend
rm -rf node_modules package-lock.json
npm install
```

---

## 🏗️ Production Build

### Build Frontend for Production:

```bash
cd frontend
npm run build
```

This creates an optimized build in `frontend/build/` directory.

### Deploy Backend:

1. Set production `JWT_SECRET` in `.env`
2. Use process manager like PM2:
   ```bash
   npm install -g pm2
   pm2 start backend/server.js --name skincare-api
   ```

---

## 📂 Project Structure

```
dr-salakki-skincare/
├── backend/
│   ├── routes/          # API routes
│   ├── utils/           # Helper functions
│   └── server.js        # Express server
├── frontend/
│   ├── public/          # Static files
│   ├── src/
│   │   ├── components/  # React components
│   │   └── pages/       # Page components
│   └── package.json
├── data/                # Excel files (auto-generated)
├── .env                 # Environment variables
└── package.json         # Root package.json
```

---

## 🔄 Development Workflow

1. **Make changes** to code
2. **Save files** (hot reload will update automatically)
3. **Test in browser** at http://localhost:3000
4. **Check console** for errors
5. **Test API** endpoints at http://localhost:5000/api/health

---

## 📞 Quick Reference

| Action | Command |
|--------|---------|
| Install all | `npm install && cd frontend && npm install` |
| Run everything | `npm run dev` |
| Run backend only | `npm run server` |
| Run frontend only | `npm run client` |
| Build for production | `cd frontend && npm run build` |
| Check backend health | Visit http://localhost:5000/api/health |

---

## ✅ Verification Checklist

After setup, verify:

- [ ] Backend server running on port 5000
- [ ] Frontend server running on port 3000
- [ ] Home page loads correctly
- [ ] Can navigate to all pages
- [ ] Login works with default credentials
- [ ] Can book an appointment
- [ ] Dashboard loads appointments
- [ ] Excel files created in `data/` folder

---

**Need Help?** Check `DOCUMENTATION.md` for detailed information.

---

*Last Updated: December 2024*

