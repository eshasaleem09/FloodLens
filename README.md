# FloodLens — Urban Flood Monitoring & Community-Based Early Warning System

FloodLens is a web-based Urban Flood Monitoring and Community-Based Early Warning System designed to help communities report flood incidents, monitor flood-related information, and manage emergency reports.

The application provides an interactive dashboard with authentication, role-based access, report management, and user administration.

## Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- Redux Toolkit
- React Redux
- React Router DOM
- Axios
- CSS3
- Bootstrap
- Lucide React
- Recharts

### Backend
- Node.js
- Express.js
- PostgreSQL
- Sequelize ORM
- JWT Authentication
- bcryptjs

## Main Features

### 1. Dashboard
- Flood monitoring overview.
- Flood alert statistics.
- Monitored locations.
- Recent flood alerts.
- Community report statistics.

### 2. Authentication & Authorization
- User registration and login.
- Logout functionality.
- JWT-based authentication.
- Protected routes.
- Role-based access control.
- Persistent login sessions.

### 3. Live Monitoring
- Flood monitoring overview.
- Monitored locations.
- Water-level information.
- Flood risk indicators.

### 4. Flood Alerts
- View flood alerts.
- Search alerts.
- View alert severity.

### 5. Weather Updates
- Weather information interface.
- Search functionality.

### 6. Community Reports
- Submit flood-related reports.
- Add location and description.
- Select severity level.
- View submitted reports.
- Backend integration with PostgreSQL.

### 7. Reports & History
- View report history.
- Search and filter reports.
- Update report information.
- Manage report status according to user permissions.
- Delete reports.
- Export reports as CSV.

### 8. Profile & Settings
- View account information.
- Update personal information.
- Manage notification preferences.

### 9. User Management (Administrator)
- View registered users.
- Search users.
- Change user roles.
- Activate and deactivate accounts.
- Delete eligible users.
- Protect administrator accounts.

## User Roles

FloodLens supports three user roles:

| Role | Permissions |
|---|---|
| Administrator | User management and administrative report access |
| Emergency Responder | Access and manage flood reports |
| Community Member | Submit and manage personal reports |

## Backend Integration

The frontend communicates with the FloodLens backend through Axios.

Integrated modules include:
- User authentication.
- User profile management.
- Community flood reports.
- Reports and history.
- Administrator user management.

The backend uses PostgreSQL for persistent data storage.

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Git
- Visual Studio Code
- PostgreSQL

### 1. Clone the Frontend Repository

```bash
git clone https://github.com/eshasaleem09/FloodLens.git
cd FloodLens
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Backend API

The frontend uses the following default API address:

```text
http://localhost:5000/api
```

To configure a different backend URL, create a `.env` file in the frontend root directory:

```env
VITE_API_URL=http://localhost:5000/api
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## Production Build

Generate a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Project Structure

```text
FloodLens/
├── public/
├── src/
│   ├── app/
│   ├── assets/
│   ├── components/
│   │   ├── auth/
│   │   └── common/
│   ├── features/
│   │   ├── auth/
│   │   ├── alerts/
│   │   └── reports/
│   ├── layout/
│   ├── pages/
│   ├── services/
│   │   └── api.js
│   ├── utils/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── package.json
├── package-lock.json
└── README.md
```

## Related Repository

**Frontend:**  
https://github.com/eshasaleem09/FloodLens

**Backend:**  
https://github.com/eshasaleem09/FloodLens-backend

## Important Notes

- Live sensor feeds and real-time flood monitoring hardware are not currently integrated.
- Weather and monitoring interfaces may use sample data.
- Forgot Password functionality is currently a demonstration interface.
- Notification preferences are managed locally.
- Backend services require a running PostgreSQL database and configured environment variables.

## Developer

Developed as part of the U Devs Full Stack Development Internship Program.

**Project:** FloodLens — Urban Flood Monitoring & Community-Based Early Warning System.