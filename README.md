# Student Management System (AWT Mini-Project)

A full-stack web application designed for the **Advanced Web Technologies (AWT)** college mini-project submission. It provides a secure, minimal, and modern portal for college administrators and faculty to manage student records and academic department information.

---

## 🚀 Technology Stack

| Layer | Technology | Description |
|---|---|---|
| **Frontend** | React 18, TypeScript, Vite | Fast, typed single-page application |
| **Styling** | Tailwind CSS, Lucide Icons | Clean, institutional, responsive portal UI |
| **Backend** | Node.js, Express, TypeScript | RESTful API with structured controllers & middleware |
| **Database** | MongoDB & Mongoose ODM | Document database (Local MongoDB & MongoDB Compass) |
| **Authentication** | JSON Web Tokens (JWT) & bcryptjs | Secure password hashing & token-based session auth |

---

## ✨ Features

### 1. Authentication & Security
- **Sign Up**: New administrator registration with name, email validation, and encrypted password storage.
- **Sign In**: Secure authentication using email and password, returning signed JWT tokens.
- **Logout**: Clears session and cached tokens.
- **Protected Routes**: All student management API endpoints verify the JWT `Bearer` token via Express middleware.

### 2. Dashboard & Analytics
- **Total Students Counter**: Live metric reflecting total documents in MongoDB.
- **Department Metrics**: Shows number of active engineering departments.
- **Database Connection Badge**: Real-time status display.
- **Clean Table Layout**: Intuitive desktop and mobile responsive records table.

### 3. Complete Student CRUD Operations
- **Create**: Add new student with validation for name, unique roll number, email, department, semester, and phone number.
- **Read**:
  - Filter by Academic Department.
  - Live instant search by Student Name, Roll Number, Email, or Phone.
  - Dedicated **View Profile** modal showing complete record details and registration timestamp.
- **Update**: Edit existing student records with pre-filled forms and conflict prevention for roll numbers.
- **Delete**: Safe delete dialog with confirmation before permanent removal from MongoDB.

---

## 📁 Project Structure

```text
AWT_mini/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.ts               # Mongoose MongoDB connection
│   │   ├── controllers/
│   │   │   ├── authController.ts   # Signup, Signin, Me
│   │   │   └── studentController.ts# Student CRUD + Stats logic
│   │   ├── middleware/
│   │   │   └── auth.ts             # JWT authentication middleware
│   │   ├── models/
│   │   │   ├── Student.ts          # Mongoose Student schema
│   │   │   └── User.ts             # Mongoose User schema (bcrypt)
│   │   ├── routes/
│   │   │   ├── authRoutes.ts       # /api/auth routes
│   │   │   └── studentRoutes.ts    # /api/students routes
│   │   ├── seed.ts                 # Database seeder with sample data
│   │   └── index.ts                # Express server entry point
│   ├── .env                        # Active environment variables
│   ├── .env.example                # Example environment template
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── DeleteConfirmModal.tsx # Safe delete confirmation
│   │   │   ├── Navbar.tsx             # College header & logout
│   │   │   ├── StatCard.tsx           # Dashboard metric card
│   │   │   ├── StudentModal.tsx       # Add / Edit form modal
│   │   │   ├── StudentTable.tsx       # Searchable student table
│   │   │   └── StudentViewModal.tsx   # Detailed student profile view
│   │   ├── context/
│   │   │   └── AuthContext.tsx        # React Auth provider & state
│   │   ├── pages/
│   │   │   ├── Dashboard.tsx          # Main records management portal
│   │   │   ├── SignIn.tsx             # Sign in page
│   │   │   └── SignUp.tsx             # Admin registration page
│   │   ├── services/
│   │   │   └── api.ts                 # Typed fetch API client
│   │   ├── types/
│   │   │   └── index.ts               # TypeScript data interfaces
│   │   ├── App.tsx                    # Route state controller
│   │   ├── main.tsx                   # Frontend entry point
│   │   └── index.css                  # Tailwind styles
│   ├── .env                           # Frontend environment variables
│   ├── .env.example
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.ts
│
├── package.json                       # Root convenience scripts
└── README.md                          # Project documentation
```

---

## 🛠️ Prerequisites

Before running the application, make sure you have:
1. **Node.js** (v18 or higher installed): [https://nodejs.org/](https://nodejs.org/)
2. **MongoDB Community Server** installed and running locally, OR **MongoDB Compass** connected to `mongodb://127.0.0.1:27017`

---

## ⚙️ Installation & Running the Project

### Step 1: Clone or Open the Project
Open a terminal in the project root folder `AWT_mini`.

### Step 2: Configure Environment Variables

**Backend (`backend/.env`):**
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/student_management_db
JWT_SECRET=awt_mini_project_secret_key_2026
CLIENT_URL=http://localhost:5173
```

**Frontend (`frontend/.env`):**
```env
VITE_API_URL=http://localhost:5000/api
```
*(Both `.env` files are already pre-configured ready to go!)*

---

### Step 3: Install Dependencies
Run the install command in both directories:

```bash
# In the backend directory:
cd backend
npm install

# In the frontend directory:
cd ../frontend
npm install
```

---

### Step 4: Seed Sample Data (Optional but Recommended for Viva)
We have included a seed script that populates realistic student records and a ready-to-use administrator account:

```bash
cd backend
npm run seed
```

**Default Admin Credentials:**
- **Email:** `admin@college.edu`
- **Password:** `admin123`

*(You can also sign up with your own account directly on the web interface!)*

---

### Step 5: Start the Application

You need two terminal windows open:

**Terminal 1 — Start the Backend Server:**
```bash
cd backend
npm run dev
```
> The API server will run on `http://localhost:5000` and automatically connect to MongoDB.

**Terminal 2 — Start the Frontend Development Server:**
```bash
cd frontend
npm run dev
```
> The React application will start on `http://localhost:5173`. Open this URL in your web browser.

---

## 🍃 Viewing Data in MongoDB Compass

1. Open **MongoDB Compass**.
2. Connect to the local connection string:
   ```text
   mongodb://127.0.0.1:27017
   ```
3. Locate the database named:
   ```text
   student_management_db
   ```
4. You will see two collections:
   - `users`: Contains administrator accounts with bcrypt-hashed passwords.
   - `students`: Contains the student documents with `name`, `rollNumber`, `email`, `department`, `semester`, `phone`, and timestamps.
5. Any create, update, or delete operation performed in the React UI will instantly update in MongoDB Compass upon clicking Refresh.

---

## 🚀 Deployment Guide (GitHub + Render + Vercel)

### Part 1: Push Your Code to GitHub

1. Go to [GitHub.com](https://github.com) and log in.
2. Click **New Repository** (the green button or `+` at the top right).
3. Name your repository (e.g., `student-management-system`).
4. Leave it **Public** (or Private) and **do not** check "Initialize with a README" (we already have one). Click **Create repository**.
5. Copy your repository's URL (e.g. `https://github.com/your-username/student-management-system.git`).
6. In your project root terminal (`c:\Users\yashu\OneDrive\Desktop\AWT_mini`), run:
   ```bash
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo-name>.git
   git push -u origin main
   ```
   *(Replace `<your-username>` and `<your-repo-name>` with your actual GitHub username and repository name).*

---

### Part 2: Set Up Free Cloud MongoDB (MongoDB Atlas)
> ⚠️ **Important:** Your local MongoDB (`127.0.0.1:27017`) cannot be reached by Render on the internet. You need a free cloud database:

1. Sign up / Log in to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Create a free **M0 Sandbox** cluster (choose AWS or Google Cloud, free tier).
3. Under **Security > Database Access**:
   - Create a database user (e.g. username `admin`, password `yourpassword123`). Note down the password!
4. Under **Security > Network Access**:
   - Click **Add IP Address** -> Choose **Allow Access from Anywhere (`0.0.0.0/0`)** -> Confirm.
5. Go to **Databases > Clusters** -> Click **Connect** -> Choose **Drivers** (Node.js).
6. Copy the connection string, which looks like:
   ```text
   mongodb+srv://admin:<password>@cluster0.abcde.mongodb.net/student_management_db?retryWrites=true&w=majority
   ```
   *(Replace `<password>` with your database user's password).*

---

### Part 3: Deploy Backend to Render

1. Go to [Render.com](https://render.com/) and sign in with GitHub.
2. Click **New +** -> Select **Web Service**.
3. Choose **Build and deploy from a Git repository** and connect your repository.
4. Configure the Web Service settings:
   - **Name:** `student-management-backend` (or your preferred name)
   - **Region:** Closest to you (e.g., Singapore, Frankfurt, Oregon)
   - **Branch:** `main`
   - **Root Directory:** `backend`  *(⚠️ Important!)*
   - **Runtime:** `Node`
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`
   - **Plan Type:** `Free`
5. Scroll down to **Environment Variables** and add the following keys:
   - `MONGODB_URI` = `<Your MongoDB Atlas connection string from Part 2>`
   - `JWT_SECRET` = `awt_college_project_jwt_secret_2026`
   - `CLIENT_URL` = `*`
6. Click **Create Web Service**.
7. Render will build and deploy your backend. Once deployed, Render will provide a public URL (e.g., `https://student-management-backend.onrender.com`).
8. You can verify it works by visiting: `https://your-backend.onrender.com/api/health` in your browser (you should see `{"status":"ok", ...}`).

---

### Part 4: Deploy Frontend to Vercel

1. Go to [Vercel.com](https://vercel.com/) and sign in with GitHub.
2. Click **Add New...** -> **Project**.
3. Select your GitHub repository and click **Import**.
4. In the configuration screen:
   - **Framework Preset:** `Vite` (Vercel usually auto-detects this)
   - **Root Directory:** Click `Edit` and select `frontend` *(⚠️ Important!)*
5. Open the **Environment Variables** dropdown and add:
   - **Name:** `VITE_API_URL`
   - **Value:** `https://your-backend.onrender.com/api`
     *(Make sure this is your live Render backend URL from Part 3 with `/api` at the end, without a trailing slash!)*
6. Click **Deploy**.
7. Vercel will build the React Vite application in less than a minute and give you a live production URL (e.g. `https://student-management-system.vercel.app`)!

---

### Part 5: (Optional) Seed Sample Data on Render
To populate your cloud MongoDB Atlas database with the demo student accounts:
On your local machine, temporarily update `backend/.env` with your `MONGODB_URI` from MongoDB Atlas, and run:
```bash
cd backend
npm run seed
```
This will immediately create the default admin (`admin@college.edu` / `admin123`) and 5 sample student profiles directly in your live cloud MongoDB Atlas!

---

## 📡 REST API Reference

### Authentication Endpoints (`/api/auth`)
| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `POST` | `/api/auth/signup` | Register a new administrator | No |
| `POST` | `/api/auth/signin` | Login and receive JWT token | No |
| `GET` | `/api/auth/me` | Retrieve profile of logged-in user | Yes (`Bearer <token>`) |

### Student Records Endpoints (`/api/students`)
| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `GET` | `/api/students` | Get all students (supports `?search=query`) | Yes |
| `GET` | `/api/students/stats` | Get dashboard summary metrics | Yes |
| `GET` | `/api/students/:id` | Get single student details by ID | Yes |
| `POST` | `/api/students` | Create new student record | Yes |
| `PUT` | `/api/students/:id` | Update existing student record | Yes |
| `DELETE` | `/api/students/:id` | Delete student record | Yes |

---

## 🎓 AWT College Viva & Evaluation Highlights

When presenting this project for your college evaluation, you can highlight:

1. **Full TypeScript Coverage:** Both frontend and backend leverage TypeScript for strict type safety and compile-time bug prevention.
2. **Separation of Concerns:** Clear MVC-style folder structure (`controllers`, `models`, `routes`, `middleware`, `services`, `components`).
3. **Password Security:** Passwords are never stored in plain text; they are salted and hashed with `bcryptjs` (cost factor 10).
4. **Stateless Authentication:** Uses JSON Web Tokens (`jwt.sign` and `jwt.verify`) stored in client `localStorage` and passed in HTTP `Authorization: Bearer` headers.
5. **Data Integrity & Validation:** Unique constraint on `rollNumber` and regex email validation at both the Mongoose schema and Express controller levels.
6. **Clean Institutional Design:** Designed specifically to reflect a real college academic portal with minimal white/slate styling, clear tabular hierarchy, and fast responsiveness.
