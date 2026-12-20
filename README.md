# Smart Waste Management System

## Project Overview
The Smart Waste Management System is a MERN stack web application designed to simplify garbage reporting and collection management. It allows users to report waste-related problems and track their report status. Administrators can manage reports, update collection status, and monitor waste management activities.

## Technologies Used
- **Frontend:** React.js
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Authentication:** JWT and bcrypt.js
- **API Communication:** Fetch API
- **Development Tools:** VS Code, Postman, MongoDB Compass

## Features

### User Module
- User registration and login.
- Secure JWT-based authentication.
- Submit garbage reports.
- View personal waste reports.
- Edit reports while their status is Reported.
- Delete personal reports while their status is Reported.
- Track report status.

### Admin Module
- Admin login.
- View all waste reports.
- Filter reports by status.
- Update report status.
- Delete any waste report.
- View report statistics.

## Waste Report Status
1. Reported
2. In Progress
3. Collected

## Project Structure

```text
Smart_Waste_Management_System/
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── App.js
│       └── index.js
├── server/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the Repository
```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Backend Setup
```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
npm start
```

Frontend runs at:
`http://localhost:3000`

Backend runs at:
`http://localhost:5000`

## Database Collections
- Users
- WasteReports

## Authentication and Security
- Passwords are hashed using bcrypt.js.
- JWT tokens are used for authentication.
- Protected routes restrict unauthorized access.
- Admin privileges are checked through role-based authorization.

## Future Enhancements
- Real-time garbage collection tracking.
- Notifications for report status changes.
- Waste collection scheduling.
- Advanced analytics and reporting.

## Conclusion
The Smart Waste Management System provides a simple digital platform for reporting and managing waste collection activities. It improves communication between citizens and administrators and supports more organized waste management.