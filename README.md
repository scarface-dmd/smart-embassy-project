# AI-Based Smart Embassy Support Portal for Sri Lankans in Gulf Countries

A full-stack, responsive web application built to assist Sri Lankan expatriates living in Gulf (GCC) countries (Saudi Arabia, UAE, Qatar, Kuwait, Oman, Bahrain) with abroad-related problems.

## 🚀 Key Features

1. **Multilingual Interface**: Instantly translate the entire application into **English**, **Sinhala (සිංහල)**, or **Tamil (தமிழ்)** with a single click.
2. **AI Chat Assistant**: Multilingual AI trained in Gulf labor laws, passport renewals, exit permits, and salary recovery (with live Gemini API integration & robust offline fallback).
3. **Smart Document Checker**: Interactive scanner detailing required papers, official fees, and estimated processing timelines.
4. **Embassy Finder**: GPS route links, working hours, and emergency SOS call handles for GCC embassies and consulates.
5. **Labor Complaint Assistant**: Log secure disputes (salary delay, contract changes, or passport withholding) for direct administrative follow-ups.
6. **24/7 Emergency SOS**: Immediate danger distress trigger dispatches location coordinates to embassy outreach officers. Includes direct phone links.
7. **Visa & Passport Solver**: Legal guidelines and warnings for runaway claims (Huroob objections), expired residencies, or exit complications.
8. **Guides & Videos**: Educational guides and YouTube tutorials for Gulf rules.
9. **Admin Portal**: Embassy administrative control panel to manage cases, edit notes, and track emergency SOS signals.

---

## 🛠️ Technology Stack

- **Frontend**: React, Vite, Tailwind CSS, Lucide Icons, Axios, Framer Motion.
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB.
- **Authentication**: JWT & Role-Based Access Controls (User and Admin logins).

---

## 📂 Project Architecture

```
test/
├── backend/
│   ├── config/db.js           # MongoDB connection configuration
│   ├── middleware/auth.js     # JWT token authentication filters
│   ├── models/                # Database models (User, Complaint, SOS)
│   ├── routes/                # API routers (auth, complaints, emergencies, AI)
│   ├── server.js              # Express entrypoint
│   └── .env                   # Environment variables configurations
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/        # Navbar, Sidebar, Footer components
    │   ├── context/           # Global Translation & Auth states
    │   ├── pages/             # Layout view controllers (Home, Dashboard, Chat, etc.)
    │   ├── App.jsx            # Main app router
    │   ├── index.css          # Tailwind CSS style overrides
    │   └── main.jsx           # Mounting entrypoint
    ├── vite.config.js         # Port proxy configurations
    └── tailwind.config.js     # Custom brand colors (blue, purple, green)
```

---

## ⚙️ How to Setup and Run

### Prerequisites
- Node.js installed on your system.
- MongoDB Server running locally (`mongodb://localhost:27017`) or a MongoDB Atlas URI.

### 🛡️ Step 1: Run the Backend
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run start
   ```
   *The backend will boot on `http://localhost:5000`.*

---

### 🎨 Step 2: Run the Frontend
1. Open a new terminal window and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Boot the development dev server:
   ```bash
   npm run dev
   ```
   *The frontend will boot on `http://localhost:3000`.*

---

### 🔑 Step 3: Sandboxed Authentication Testing
1. **User Sign Up / Login**: Register on the Register page. Select your current Gulf country and enter your passport details.
2. **Admin Access**: To gain Admin rights, toggle the **"Register as Embassy Administrator"** checkbox when creating your account. Doing so grants immediate access to the **Admin Dashboard** containing all cases and emergency metrics!
