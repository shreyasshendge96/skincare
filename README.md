# Dr.Salakki's Skincare - Clinic Management System

A complete, responsive web application for managing a skincare clinic with appointment booking, doctor dashboards, and admin management features.

## 🚀 Quick Start

### Installation

1. **Install root dependencies:**
```bash
npm install
```

2. **Install frontend dependencies:**
```bash
cd frontend
npm install
cd ..
```

3. **Setup environment variables:**
Create a `.env` file in the root directory:
```
PORT=5000
JWT_SECRET=your-secret-key-change-in-production
```

4. **Run the application:**
```bash
npm run dev
```

The app will be available at:
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000

### Default Login Credentials

**Admin:**
- Username: `admin`
- Password: `admin123`

**Doctor:**
- Username: `doctor`
- Password: `doctor123`

## ✨ Features

- ✅ **Patient Appointment Booking** - Online appointment booking with photo upload
- ✅ **Service Showcase** - Display all clinic services with descriptions
- ✅ **Doctor Profiles** - Expert doctor information and booking
- ✅ **Admin Dashboard** - Complete user and appointment management
- ✅ **Doctor Dashboard** - View and manage appointments, add notes
- ✅ **Contact Form** - Customer inquiry handling
- ✅ **Excel Storage** - All data stored in Excel files (xlsx)
- ✅ **JWT Authentication** - Secure login system
- ✅ **Responsive Design** - Works on all devices
- ✅ **Modern UI** - Beautiful Tailwind CSS design with animations

## 📁 Project Structure

```
dr-salakki-skincare/
├── backend/          # Node.js/Express backend
├── frontend/         # React frontend
├── data/            # Excel files (auto-generated)
└── DOCUMENTATION.md # Complete documentation
```

## 🛠️ Technology Stack

- **Frontend:** React, Tailwind CSS, React Router
- **Backend:** Node.js, Express
- **Storage:** Excel files (xlsx)
- **Authentication:** JWT tokens

## 📖 Documentation

See [DOCUMENTATION.md](./DOCUMENTATION.md) for:
- Complete API documentation
- Database structure
- Function descriptions
- CRUD operation flows
- Conversion guide for other businesses

## 🎯 Key Pages

1. **Home** - Hero section with clinic information
2. **Services** - All available services
3. **Doctors** - Expert doctor profiles
4. **About Us** - Clinic information and timings
5. **Contact** - Contact form and location
6. **Book Appointment** - Patient appointment booking
7. **Doctor Dashboard** - Appointment management
8. **Admin Dashboard** - User and system management

## 🔧 Available Scripts

- `npm run dev` - Run both frontend and backend
- `npm run server` - Run backend only
- `npm run client` - Run frontend only

## 📝 Notes

- Data is stored in Excel files in the `data/` directory
- Images are stored as base64 strings in Excel
- All CRUD operations persist correctly
- Authentication uses JWT tokens

## 🔒 Security

- Passwords are hashed using bcrypt
- JWT tokens for authentication
- Protected routes for dashboards
- Input validation on both frontend and backend

## 📞 Support

For detailed documentation, see [DOCUMENTATION.md](./DOCUMENTATION.md)

---

**Built with ❤️ for Dr.Salakki's Skincare**

