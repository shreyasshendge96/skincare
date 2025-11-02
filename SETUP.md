# Setup Instructions

## Quick Setup Guide

### Step 1: Install Dependencies

```bash
# Install root dependencies (backend)
npm install

# Install frontend dependencies
cd frontend
npm install
cd ..
```

### Step 2: Environment Setup

Create a `.env` file in the root directory:

```env
PORT=5000
JWT_SECRET=your-secret-key-change-in-production
```

### Step 3: Create Data Directory

The `data/` directory will be created automatically when you run the server for the first time. Or create it manually:

```bash
mkdir data
```

### Step 4: Run the Application

**Option 1: Run both frontend and backend together**
```bash
npm run dev
```

**Option 2: Run separately**

Terminal 1 (Backend):
```bash
npm run server
```

Terminal 2 (Frontend):
```bash
cd frontend
npm start
```

### Step 5: Access the Application

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000

## Default Credentials

**Admin Login:**
- Username: `admin`
- Password: `admin123`

**Doctor Login:**
- Username: `doctor`
- Password: `doctor123`

## Troubleshooting

### Port Already in Use
If port 5000 or 3000 is already in use:
- Change PORT in `.env` file
- Or kill the process using the port

### Excel Files Not Created
- Ensure the `data/` directory exists
- Check file permissions
- Run the server and check console for errors

### Frontend Not Loading
- Make sure backend is running first
- Check browser console for errors
- Verify API proxy is set correctly in `package.json`

### Authentication Issues
- Verify JWT_SECRET is set in `.env`
- Clear browser localStorage
- Check backend logs for errors

## Next Steps

1. Login with admin credentials
2. Create test appointments
3. Explore all features
4. Customize branding and content
5. See DOCUMENTATION.md for detailed information

