# CampusConnect – Campus Placement Management System

CampusConnect is a full-stack MERN application designed to simplify campus placement activities by connecting students and placement administrators through a centralized platform.

CampusConnect also integrates Google Gemini AI to generate role-specific interview preparation guides based on placement drive requirements and technical skills. The AI feature has been tested locally; production verification is pending.

This existing project was enhanced for the Frigga Cloud Software Developer Intern technical assessment using the Code0 VS Code extension.

## Live Demo

- Application: https://campus-connect-git-main-prathmesh2575.vercel.app/
- GitHub: https://github.com/Prathmesh2575/CampusConnect

## Problem Statement

Traditional campus placement processes often involve spreadsheets, manual eligibility verification, and scattered communication.

CampusConnect addresses these challenges by providing a centralized platform for managing student profiles, placement opportunities, eligibility verification, and job applications.

## Key Features

### Student Module

- Student registration and secure login.
- Personalized student dashboard.
- Academic profile and skills management.
- View available placement opportunities.
- Automatic placement eligibility checking.
- Eligibility rejection reasons.
- Apply for eligible placement opportunities.
- Track application status.

### Admin Module

- Secure admin authentication.
- Admin dashboard.
- Student management.
- Create, update and delete placement drives.
- Define company-specific eligibility criteria.
- Manage student applications.
- Update application status.

### AI Interview Preparation Module

- Role-specific technical questions with answers.
- Coding practice questions with hints.
- HR interview questions and preparation tips.
- Important technical preparation topics and a three-day roadmap.
- Dynamic generation based on placement drive details.
- Markdown rendering in a scrollable React modal.
- Loading indicators, error handling and temporary in-memory guide reuse.
- Available to authenticated students regardless of placement eligibility.

### Security

- JWT-based authentication.
- Password hashing using bcryptjs.
- Role-based authorization.
- Backend input validation.
- Centralized environment configuration.
- Protected API endpoints.
- CORS configuration.
- Helmet security headers.
- API rate limiting.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, Bootstrap |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcryptjs |
| API Communication | REST APIs, Axios |
| Routing | React Router |
| API Testing | Postman |
| Version Control | Git, GitHub |
| Generative AI | Google Gemini API |
| AI SDK | @google/genai |
| AI Content Rendering | React Markdown |
| AI Development Tool | Code0 |
| Frontend Deployment | Vercel |

## Application Architecture

CampusConnect follows a three-tier architecture.

```text
Presentation Layer
React.js + Bootstrap
        |
        | REST API / JSON
        v
Application Layer
Node.js + Express.js
Controllers, Routes, Middleware
        |
        | Mongoose ODM
        v
Database Layer
MongoDB Atlas
```

The frontend manages user interactions, the backend handles business logic and authentication, and MongoDB stores application data.

## AI Interview Preparation Architecture

```text
Student → React (Prepare with AI)
    → POST /api/ai/interview-prep/:jobId
    → AI rate limiter → JWT authentication → Student authorization
    → Job ID validation → MongoDB placement drive lookup
    → AI controller → Google Gemini API
    → JSON response → React Markdown interview guide
```

The backend constructs a prompt using the company name, job role, description and required skills. Student personal data and credentials are not included in the prompt.

### AI API Endpoint

`POST /api/ai/interview-prep/:jobId`

Requires a valid student JWT in the Authorization header (`Bearer <token>`). No request body is required.

### AI Security and Reliability

- Gemini API key stored on the backend only.
- Student-only access and JWT authentication.
- AI-specific rate limit of five requests per IP address per 15 minutes.
- Job ID validation and missing-job handling.
- Restricted Markdown rendering: raw HTML, images and links are not rendered.
- Error handling for empty responses, service failures and quota limits.
- AI content is intended for practice, may contain inaccuracies and does not represent verified company interview questions.

## Project Structure

```text
CampusConnect/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   ├── public/
│   ├── .env.example
│   └── package.json
├── screenshots/
├── .gitignore
└── README.md
```

## Core Application Workflow

1. Students register and log in.
2. Students complete their academic profiles.
3. Administrators create placement drives with eligibility criteria.
4. The backend compares student profiles with company requirements.
5. Eligible students can apply for placement opportunities.
6. Administrators review applications and update their status.
7. Students track their application progress.

## Automatic Eligibility Checking

The application evaluates student eligibility based on company requirements, including:

- CGPA
- Academic percentages
- Engineering branch
- Graduation year
- Active backlogs
- Required skills

Students who do not satisfy the requirements receive eligibility rejection reasons.

The backend also revalidates eligibility when an application is submitted and prevents duplicate applications.

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Git
- MongoDB Atlas account or MongoDB instance
- Google Gemini API key (for AI interview preparation)

### 1. Clone the Repository

```bash
git clone https://github.com/Prathmesh2575/CampusConnect.git
cd CampusConnect
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file using the provided template.

For Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Configure the following environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
ADMIN_NAME=Placement Officer
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=your_strong_password
NODE_ENV=development
CLIENT_URL=http://localhost:5173
GEMINI_API_KEY=your_gemini_api_key_here
```

Replace the placeholder values with your own configuration.

Never commit actual credentials or secret environment files.

### 3. Create an Admin Account

After configuring the backend environment variables, run:

```bash
node scripts/createAdmin.js
```

### 4. Start the Backend

```bash
npm run dev
```

The backend runs at:

http://localhost:5000

### 5. Frontend Setup

Open a separate terminal from the project root.

```bash
cd frontend
npm install
```

Create the frontend environment file.

```powershell
Copy-Item .env.example .env
```

Configure the API URL:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

## Application Screenshots

### Login Page

![Login Page](screenshots/login.png)

### Student Dashboard

![Student Dashboard](screenshots/student-dashboard.png)

### Placement Drives

![Placement Drives](screenshots/placement-drives.png)

### Automatic Eligibility Checking

![Eligibility Checking](screenshots/eligibility.png)

### Application Tracking

![Applications](screenshots/applications.png)

### Admin Dashboard

![Admin Dashboard](screenshots/admin-dashboard.png)

### AI Interview Preparation

![AI Interview Preparation](screenshots/ai-interview-preparation.png)

## Testing and Debugging

The project uses manual application testing, Postman API testing, terminal logs and Git diff reviews for verification.

### Assessment Verification

| Test | Result |
|---|---|
| Backend startup | Passed |
| MongoDB connection | Passed |
| Frontend startup | Passed |
| Environment variable loading | Passed |
| Updated database logging | Passed |
| Configuration code review | Completed |
| Sensitive file ignore rules | Verified |
| Sensitive filenames in Git history | No matches found |

### AI Integration Verification

| Test | Result |
|---|---|
| Gemini API connection | Passed locally |
| Authenticated AI endpoint (Postman) | Passed locally |
| React AI guide generation and Markdown rendering | Passed locally |
| Frontend production build | Passed (bundle size warning) |
| Frontend npm audit | 0 vulnerabilities at time of testing |
| Backend dependency audit and negative AI security tests | Final verification pending |
| Production AI deployment | Verification pending |

### Functional Testing Scenarios

- Student registration and login.
- Invalid login credentials.
- Unauthorized access to protected APIs.
- Role-based access restrictions.
- Student profile management.
- Placement drive management.
- Eligibility validation.
- Duplicate application prevention.
- Application status tracking.

## AI Development Experience – Code0

For the Frigga Cloud technical assessment, I used the Code0 VS Code extension to analyze, review and enhance the existing CampusConnect application.

Code0 assisted with understanding the application architecture, reviewing security configurations and implementing maintainability improvements.

### Activity 1: Application Architecture Analysis

**Objective:** Understand the existing application architecture and identify improvement opportunities.

**How Code0 helped:**

- Analyzed the MERN stack architecture.
- Reviewed the frontend and backend folder structure.
- Identified maintainability and configuration improvements.
- Suggested extracting shared eligibility logic and introducing pagination.

**Independent verification:**

I reviewed the recommendations against the existing application structure and selected configuration improvements that would not unnecessarily change the core application.

**Outcome:**

Identified practical improvements while preserving existing functionality.

![Code0 Architecture Review](screenshots/code0-architecture-review.png)

### Activity 2: Configuration and Security Review

**Objective:** Identify environment configuration and credential management issues.

**How Code0 helped:**

- Reviewed environment variable usage.
- Examined Git ignore configurations.
- Identified missing environment templates.
- Identified opportunities to improve configuration error messages and database logging.

**Independent verification:**

I checked Git ignore rules using `git check-ignore` and reviewed sensitive filenames in Git history using `git log`.

**Outcome:**

Confirmed that the checked secret files were ignored and identified configuration documentation improvements.

![Code0 Security Review](screenshots/code0-security-review.png)

### Activity 3: Configuration Improvements and Refactoring

**Objective:** Improve project setup, configuration clarity and maintainability.

**How Code0 helped:**

- Created backend and frontend `.env.example` files.
- Improved environment variable validation messages.
- Improved admin credential validation messages.
- Removed MongoDB hostname details from connection success logs.
- Updated Git ignore rules for environment templates.

**Independent verification:**

- Reviewed proposed file modifications.
- Inspected changes using `git diff`.
- Verified environment templates.
- Started the backend and frontend.
- Confirmed successful MongoDB connectivity.

**Outcome:**

Improved configuration documentation and error reporting. Both frontend and backend startup tests passed after the changes.

![Code0 Improvements](screenshots/code0-improvements.png)

### Responsible AI Usage

Code0 was used as a development assistant rather than a replacement for independent engineering decisions.

Recommendations were reviewed before acceptance, and configuration changes were independently inspected and tested.

Code0 reached its free model request limit during the testing stage, so subsequent startup verification was performed manually.

## Known Limitations and Future Improvements

- Expand automated test coverage.
- Introduce pagination for large admin datasets.
- Extract shared eligibility logic into a dedicated service.
- Improve placement analytics and reporting.
- Add email notifications for placement opportunities and application updates.
- Perform a more comprehensive repository secret scan.

## Learning Outcomes

Through this project and its assessment-specific enhancements, I gained practical experience in:

- Full-stack MERN development.
- REST API design and integration.
- Authentication and authorization.
- MongoDB database management.
- Business logic implementation.
- Application testing and debugging.
- Secure environment configuration.
- AI-assisted software development.
- Generative AI API integration and prompt construction.
- Secure server-side AI integration and Markdown rendering.
- Git and GitHub workflows.

## Developer

**Prathmesh Mahesh Ukirade**

GitHub: https://github.com/Prathmesh2575

---

Enhanced for the Frigga Cloud Software Developer Intern Technical Assessment.
