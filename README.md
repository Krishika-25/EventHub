
# EventHub 🎟️

A full-stack event booking platform built using the MERN stack. EventHub allows users to discover events, book tickets, and manage their bookings, while administrators can create events and manage booking requests.

## 🌐 Live Demo

**Live Website:** [EventHub](https://eventhub-five-xi.vercel.app/)

## ✨ Features

### User
- User registration and login
- Email OTP verification
- Browse and search events
- View event details
- Book event tickets
- View booking history
- Cancel bookings

### Admin
- Admin dashboard
- Create and manage events
- View all events
- View booking requests
- Confirm or cancel bookings
- Monitor booking statistics

## 🛠️ Tech Stack

**Frontend**
- React.js
- Vite
- Tailwind CSS
- React Router
- Axios

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Nodemailer
- bcryptjs

## 📁 Project Structure

```text
EventHub/
├── clientside/
│   ├── src/
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── serverside/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── .env.example
│   ├── index.js
│   └── package.json
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd EventHub
```

### 2. Setup the Backend

```bash
cd serverside
npm install
```

Create a `.env` file inside the `serverside` folder and configure:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_16_digit_app_password
JWT_SECRET=your_generated_secret
```

### 3. Start the Backend

```bash
npm run dev
```

The backend will run on:

`http://localhost:5000`

### 4. Setup the Frontend

Open another terminal:

```bash
cd clientside
npm install
npm run dev
```

The frontend will run on the local URL displayed by Vite, usually:

`http://localhost:5173`

## 🔐 Environment Variables

| Variable | Description |
|---|---|
| PORT | Backend server port |
| MONGODB_URI | MongoDB connection string |
| EMAIL_USER | Email address used for OTP verification |
| EMAIL_PASS | Email app password |
| JWT_SECRET | Secret key for JWT authentication |

## 🚀 Future Improvements

- Online payment integration
- Event categories and advanced filters
- Improved booking management
- Deployment and production optimization

## 📸 Screenshots

### Home Page
![Home Page](screenshots/home.png)

### Events
![Events](screenshots/events.png)

### User Dashboard
![User Dashboard](screenshots/user-dashboard.png)

### Admin Dashboard
![Admin Dashboard](screenshots/admin-dashboard.png)

## 👩‍💻 Author

**Krishika Dhiman**

GitHub: [Krishika-25](https://github.com/Krishika-25)

LinkedIn: [LinkedIn Profile](https://www.linkedin.com/in/krishika-dhiman-a8358028a/)
