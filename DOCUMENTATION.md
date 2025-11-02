# Dr.Salakki's Skincare - Complete Documentation

## 📋 Table of Contents
1. [Project Overview](#project-overview)
2. [Technology Stack](#technology-stack)
3. [Folder Structure](#folder-structure)
4. [Installation & Setup](#installation--setup)
5. [Database & Storage](#database--storage)
6. [Function Descriptions](#function-descriptions)
7. [Data Flow & CRUD Operations](#data-flow--crud-operations)
8. [Authentication System](#authentication-system)
9. [API Endpoints](#api-endpoints)
10. [Reusing for Other Businesses](#reusing-for-other-businesses)

---

## 🎯 Project Overview

Dr.Salakki's Skincare is a complete web application for managing a skincare clinic, including:
- Patient appointment booking
- Doctor and admin dashboards
- Service and doctor information pages
- Contact form handling
- User authentication and management
- Data storage using Excel files

---

## ⚙️ Technology Stack

### Frontend
- **React 18.2.0** - UI library
- **React Router DOM 6.20.0** - Client-side routing
- **Tailwind CSS 3.x** - Utility-first CSS framework
- **Lucide React** - Icon library
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime environment
- **Express 4.18.2** - Web framework
- **xlsx** - Excel file handling
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **CORS** - Cross-origin resource sharing

### Storage
- **Excel Files (.xlsx)** - Primary data storage
  - `appointments.xlsx` - All appointment records
  - `contacts.xlsx` - Contact form submissions
  - `users.xlsx` - User credentials and information

---

## 📁 Folder Structure

```
dr-salakki-skincare/
│
├── backend/
│   ├── routes/
│   │   ├── appointments.js      # Appointment CRUD operations
│   │   ├── users.js             # User management
│   │   ├── contacts.js          # Contact form handling
│   │   └── auth.js              # Authentication routes
│   ├── utils/
│   │   └── excelHelper.js       # Excel read/write utilities
│   └── server.js                # Express server setup
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js        # Navigation component
│   │   │   ├── Footer.js        # Footer component
│   │   │   ├── ServiceCard.js   # Service display card
│   │   │   └── DoctorCard.js    # Doctor profile card
│   │   ├── pages/
│   │   │   ├── Home.js          # Home page
│   │   │   ├── Services.js      # Services listing
│   │   │   ├── Doctors.js       # Doctor profiles
│   │   │   ├── About.js         # About us page
│   │   │   ├── Contact.js       # Contact form
│   │   │   ├── BookAppointment.js  # Appointment booking
│   │   │   ├── AdminLogin.js    # Login page
│   │   │   ├── DoctorDashboard.js  # Doctor dashboard
│   │   │   └── AdminDashboard.js   # Admin dashboard
│   │   ├── App.js               # Main app component
│   │   ├── index.js             # React entry point
│   │   └── index.css            # Global styles
│   ├── package.json
│   ├── tailwind.config.js
│   └── postcss.config.js
│
├── data/                        # Auto-generated (gitignored)
│   ├── appointments.xlsx
│   ├── contacts.xlsx
│   ├── users.xlsx
│   └── doctor_report.xlsx
│
├── package.json                 # Root package.json
├── .gitignore
├── .env.example
└── DOCUMENTATION.md
```

---

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Step 1: Install Root Dependencies
```bash
npm install
```

### Step 2: Install Frontend Dependencies
```bash
cd frontend
npm install
cd ..
```

### Step 3: Setup Environment Variables
Create a `.env` file in the root directory:
```
PORT=5000
JWT_SECRET=your-secret-key-change-in-production
```

### Step 4: Create Data Directory
The `data/` directory will be created automatically when the server runs. Alternatively:
```bash
mkdir data
```

### Step 5: Run the Application

**Development Mode (Both Frontend & Backend):**
```bash
npm run dev
```

**Or run separately:**

Terminal 1 (Backend):
```bash
npm run server
```

Terminal 2 (Frontend):
```bash
npm run client
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

### Default Login Credentials

**Admin:**
- Username: `admin`
- Password: `admin123`

**Doctor:**
- Username: `doctor`
- Password: `doctor123`

---

## 💾 Database & Storage

### Excel File Structure

#### appointments.xlsx
| Column | Type | Description |
|--------|------|-------------|
| id | String | Unique identifier |
| fullName | String | Patient's full name |
| age | Number | Patient's age |
| gender | String | Male/Female/Other |
| contactNumber | String | Phone number |
| email | String | Email address |
| issueType | String | Type of skin issue |
| description | String | Detailed description |
| photo | String | Base64 encoded image |
| status | String | Pending/Completed |
| notes | String | Doctor's notes |
| createdAt | String | ISO date string |
| updatedAt | String | ISO date string (optional) |

#### contacts.xlsx
| Column | Type | Description |
|--------|------|-------------|
| id | String | Unique identifier |
| name | String | Contact person name |
| email | String | Email address |
| message | String | Contact message |
| createdAt | String | ISO date string |

#### users.xlsx
| Column | Type | Description |
|--------|------|-------------|
| id | String | Unique identifier |
| username | String | Unique username |
| email | String | Email address |
| password | String | Hashed password (bcrypt) |
| role | String | admin/doctor |
| fullName | String | Full name |
| createdAt | String | ISO date string |
| updatedAt | String | ISO date string (optional) |

### File Size & Row Limits

**Excel File Limits:**
- Maximum file size: ~10MB per file (practical limit)
- Maximum rows: ~1,000,000 (Excel 2010+)
- Recommended: Keep under 10,000 rows per file for optimal performance

**Image Storage (Base64):**
- Maximum image size: 5MB per image
- Base64 encoding increases size by ~33%
- Consider cloud storage (S3, Cloudinary) for production

### Database Full Scenario

When the database is full:

1. **Archive Old Records:**
   - Create `data/archived/` directory
   - Move old records (>1 year) to archived Excel files
   - Keep current year active

2. **Data Cleanup:**
   - Regularly export and backup data
   - Remove completed appointments older than 2 years
   - Archive contacts older than 1 year

3. **Migration to Cloud DB:**
   - Export all Excel data to JSON
   - Import to PostgreSQL/MongoDB
   - Update backend to use new database
   - Keep Excel as backup

### Migration to Cloud Database

**Example: PostgreSQL Migration**

```javascript
// backend/config/dbConfig.js
const { Pool } = require('pg');
const pool = new Pool({
  user: 'your_user',
  host: 'your_host',
  database: 'skincare_db',
  password: 'your_password',
  port: 5432,
});
```

**Migration Script:**
1. Read all Excel files
2. Create database tables
3. Insert data into PostgreSQL
4. Update routes to use database queries
5. Keep Excel export functionality for backups

---

## 🔧 Function Descriptions

### Backend Functions

#### excelHelper.js

**`readExcel(filePath)`**
- Reads an Excel file and returns array of objects
- Returns empty array if file doesn't exist
- Handles file errors gracefully

**`writeExcel(filePath, data)`**
- Writes array of objects to Excel file
- Creates directory if it doesn't exist
- Creates file with headers if data is empty

**`getFileSize(filePath)`**
- Returns file size in MB
- Returns 0 if file doesn't exist

**`getRowCount(filePath)`**
- Returns number of rows in Excel file
- Useful for monitoring database size

#### appointments.js Routes

**`GET /api/appointments`**
- Fetches all appointments
- Returns array of appointment objects

**`GET /api/appointments/:id`**
- Fetches single appointment by ID
- Returns 404 if not found

**`POST /api/appointments`**
- Creates new appointment
- Generates unique ID
- Sets default status to "Pending"
- Returns created appointment

**`PUT /api/appointments/:id`**
- Updates existing appointment
- Merges new data with existing
- Sets updatedAt timestamp
- Returns updated appointment

**`DELETE /api/appointments/:id`**
- Deletes appointment by ID
- Returns 404 if not found
- Returns success message

**`GET /api/appointments/export/doctor-report`**
- Exports all appointments to Excel
- Downloads file as `doctor_report.xlsx`

### Frontend Functions

#### BookAppointment.js

**`handlePhotoChange(e)`**
- Converts uploaded image to base64
- Sets preview image
- Stores base64 string in form state

**`handleSubmit(e)`**
- Validates form data
- Sends POST request to API
- Shows success popup
- Resets form on success
- Auto-closes popup after 3 seconds

#### DoctorDashboard.js

**`fetchAppointments()`**
- Loads all appointments from API
- Updates state with data
- Handles authentication

**`handleStatusChange(id, status)`**
- Updates appointment status
- Toggles between Pending/Completed
- Refreshes appointment list

**`handleSaveNotes(id)`**
- Saves doctor notes to appointment
- Updates appointment via API
- Closes edit mode

**`handleDelete(id)`**
- Confirms deletion
- Removes appointment via API
- Refreshes appointment list

---

## 🔄 Data Flow & CRUD Operations

### Create Operation Flow

1. **User fills form** (BookAppointment.js)
2. **Frontend validates** data
3. **Image converted** to base64 (if uploaded)
4. **POST request** sent to `/api/appointments`
5. **Backend validates** data
6. **Excel file read** (excelHelper.readExcel)
7. **New record added** to array
8. **Excel file written** (excelHelper.writeExcel)
9. **Success response** sent to frontend
10. **Success popup** displayed
11. **Form reset**

### Read Operation Flow

1. **Dashboard loads** (DoctorDashboard/AdminDashboard)
2. **GET request** sent to `/api/appointments`
3. **Backend reads** Excel file
4. **Data returned** as JSON
5. **Frontend updates** state
6. **Appointments displayed** in UI
7. **Search/filter** applied (client-side)

### Update Operation Flow

1. **User clicks "Edit"** or "Mark as Completed"
2. **Form/status updated** in frontend state
3. **PUT request** sent to `/api/appointments/:id`
4. **Backend reads** Excel file
5. **Record found** by ID
6. **Data merged** with existing record
7. **Excel file written** back
8. **Updated data returned**
9. **Frontend refreshes** appointment list

### Delete Operation Flow

1. **User clicks "Delete"**
2. **Confirmation dialog** shown
3. **DELETE request** sent to `/api/appointments/:id`
4. **Backend reads** Excel file
5. **Record filtered** out
6. **Excel file written** without deleted record
7. **Success response** sent
8. **Frontend refreshes** appointment list

---

## 🔐 Authentication System

### JWT Token Flow

1. **User submits** login form
2. **Backend validates** credentials
3. **Password compared** using bcrypt
4. **JWT token generated** (24h expiry)
5. **Token stored** in localStorage
6. **User redirected** to dashboard
7. **Token sent** in Authorization header for API requests
8. **Backend verifies** token for protected routes

### Password Security

- Passwords hashed using **bcryptjs** (10 salt rounds)
- Never stored in plain text
- Password comparison uses `bcrypt.compare()`
- Password change requires current password verification

### Default Users

Created automatically on first server start:
- **Admin:** admin / admin123
- **Doctor:** doctor / doctor123

### Protected Routes

Frontend routes protected by checking localStorage:
- `/doctor-dashboard` - Requires token
- `/admin-dashboard` - Requires token + admin role

---

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/change-password` - Change password (protected)

### Appointments
- `GET /api/appointments` - Get all appointments
- `GET /api/appointments/:id` - Get single appointment
- `POST /api/appointments` - Create appointment
- `PUT /api/appointments/:id` - Update appointment
- `DELETE /api/appointments/:id` - Delete appointment
- `GET /api/appointments/export/doctor-report` - Export to Excel

### Users
- `GET /api/users` - Get all users (admin only)
- `GET /api/users/:id` - Get single user
- `POST /api/users` - Create user (admin only)
- `PUT /api/users/:id` - Update user (admin only)
- `DELETE /api/users/:id` - Delete user (admin only)

### Contacts
- `GET /api/contacts` - Get all contacts (admin only)
- `POST /api/contacts` - Submit contact form

---

## 🔄 Reusing for Other Businesses

### Converting to Jewellery Store

#### 1. Update Branding
- Replace "Dr.Salakki's Skincare" with "Your Jewellery Store"
- Update tagline and descriptions
- Change color scheme if needed

#### 2. Modify Data Models

**appointments.xlsx → orders.xlsx**
- `fullName` → `customerName`
- `issueType` → `productType`
- `description` → `orderDetails`
- `photo` → `productImage`

**Add fields:**
- `productName`
- `quantity`
- `price`
- `deliveryAddress`

#### 3. Update Service Cards

**Services.js:**
```javascript
const services = [
  {
    title: 'Diamond Rings',
    description: 'Exquisite diamond rings...',
    icon: '💍',
  },
  // ... more products
];
```

#### 4. Update Forms

**BookAppointment.js → PlaceOrder.js**
- Change form labels
- Update dropdown options
- Modify validation rules
- Change success message

#### 5. Update Dashboards

**DoctorDashboard.js → OrderManagement.js**
- Rename "Appointments" to "Orders"
- Update status options: Pending, Processing, Shipped, Delivered
- Add order total display
- Add delivery tracking

#### 6. Update Navigation

**Navbar.js:**
```javascript
const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/products', label: 'Products' },
  { path: '/about', label: 'About Us' },
  { path: '/contact', label: 'Contact' },
];
```

#### 7. Database Structure Changes

**New Excel files:**
- `orders.xlsx` - Customer orders
- `products.xlsx` - Product catalog
- `inventory.xlsx` - Stock management
- `customers.xlsx` - Customer database

#### 8. Keep Reusable Components

**No changes needed:**
- Excel helper functions
- Authentication system
- Dashboard layout structure
- CRUD operation logic
- API route patterns

### General Conversion Steps

1. **Identify Entities:**
   - Clinic → Store/Business
   - Appointments → Orders/Bookings/Enquiries
   - Services → Products/Services
   - Doctors → Staff/Consultants

2. **Map Fields:**
   - Create mapping table for old → new field names
   - Add new fields as needed
   - Remove unnecessary fields

3. **Update UI:**
   - Change all text labels
   - Update images/icons
   - Modify color scheme
   - Adjust layouts if needed

4. **Test Functionality:**
   - Verify CRUD operations
   - Test authentication
   - Check data persistence
   - Validate form submissions

5. **Update Documentation:**
   - Modify this DOCUMENTATION.md
   - Update README.md
   - Change inline comments

---

## 📝 Additional Notes

### Performance Optimization

- **Excel Reading:** Consider caching frequently accessed data
- **Image Storage:** Use cloud storage (AWS S3, Cloudinary) for production
- **Pagination:** Implement pagination for large datasets
- **Search:** Use server-side search for better performance

### Security Considerations

- **JWT Secret:** Use strong, random secret in production
- **Password Policy:** Implement minimum length requirements
- **Rate Limiting:** Add rate limiting to prevent abuse
- **Input Validation:** Validate all user inputs on backend
- **CORS:** Configure CORS properly for production

### Future Enhancements

- Email notifications for appointments
- WhatsApp integration
- SMS reminders
- Calendar integration
- Payment gateway integration
- Multi-language support
- Mobile app development

### Troubleshooting

**Excel file not found:**
- Ensure `data/` directory exists
- Check file permissions
- Verify file path in routes

**Authentication failing:**
- Check JWT_SECRET in .env
- Verify token in localStorage
- Check token expiry

**Image upload not working:**
- Check file size limits
- Verify base64 encoding
- Check network requests

---

## 📞 Support

For issues or questions:
1. Check this documentation
2. Review error logs
3. Verify environment setup
4. Check API endpoints

---

**Last Updated:** December 2024
**Version:** 1.0.0

