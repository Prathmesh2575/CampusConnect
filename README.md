# CampusConnect — Campus Placement Portal

CampusConnect is a full-stack campus placement management application built using the MERN stack. It simplifies the placement process by connecting students and placement administrators through a centralized platform.

## Live Demo

- **Website:** https://YOUR-VERCEL-URL
- **Backend API:** https://YOUR-RENDER-URL
- **GitHub:** https://github.com/YOUR_USERNAME/CampusConnect

## Features

### Student Module

- Secure student registration and login.
- Academic profile management.
- Browse available placement drives.
- Automatic eligibility checking based on academic scores, branch, graduation year, backlogs and skills.
- Apply for eligible placement drives.
- Track application status.

### Admin Module

- Secure role-based admin authentication.
- Admin dashboard and student management.
- Create, update and manage placement drives.
- Configure company-specific eligibility criteria.
- Review student applications.
- Update recruitment statuses.

### Security and Validation

- JWT-based authentication.
- Password hashing using bcrypt.
- Role-based access control.
- Server-side input validation.
- API rate limiting and Helmet security headers.
- Duplicate application prevention using MongoDB compound indexes.
- Centralized error handling.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Bootstrap, HTML, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcryptjs |
| API Communication | Axios, REST APIs |
| Testing | Postman, Node.js Test Runner |
| Version Control | Git, GitHub |
| Deployment | Vercel, Render |

## Screenshots

### Student Dashboard

![Student Dashboard](screenshots/student-dashboard.png)

### Placement Drives

![Placement Drives](screenshots/placement-drives.png)

### Application Tracking

![My Applications](screenshots/applications.png)

### Admin Dashboard

![Admin Dashboard](screenshots/admin-dashboard.png)

## Project Structure

```text
CampusConnect/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── tests/
│   ├── utils/
│   └── server.js
├── frontend/
│   ├── public/
│   └── src/
├── screenshots/
└── README.md
```

## Local Installation

### Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/CampusConnect.git
cd CampusConnect
```

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file using `.env.example` as a reference.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

Start the backend:

```bash
npm run dev
```

### Frontend Setup

Open a separate terminal.

```bash
cd frontend
npm install
```

Create a frontend `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

## Testing

Backend validation and eligibility tests:

```bash
cd backend
npm test
```

Frontend production build:

```bash
cd frontend
npm run build
```

REST APIs can also be tested using Postman.

## Database Collections

- Users — Authentication and user roles.
- Students — Academic profiles.
- Jobs — Placement drives and eligibility criteria.
- Applications — Student applications and recruitment status.

## Future Enhancements

- Resume upload and verification.
- Email notifications.
- Interview scheduling.
- Academic record verification.
- Advanced placement analytics.
- Application status audit history.

## Project Purpose

This project was developed to demonstrate full-stack development, REST API design, authentication, database relationships, business logic, testing and cloud deployment.

CampusConnect is an academic portfolio project and is not affiliated with any recruitment company or educational institution.
