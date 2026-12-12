# FloodLens – Urban Flood Monitoring System

## About the Project

FloodLens is an Urban Flood Monitoring and Community-Based Early Warning System designed to help communities monitor flood conditions, view flood alerts, access weather updates, and report flood-related incidents.

The application provides an interactive dashboard with a user-friendly interface for monitoring flood-prone areas and managing community reports.

## Technologies Used

- React.js
- Vite
- JavaScript
- Redux Toolkit
- React Redux
- React Router DOM
- CSS3
- Bootstrap
- Lucide React
- Recharts

## Main Features

### 1. Dashboard
- Overview of flood monitoring activities.
- Flood alert statistics.
- Monitored locations.
- Recent flood alerts.

### 2. Authentication
- User registration.
- Login and logout.
- Forgot password functionality.
- Form validation.
- Protected routes.
- Role-based access control.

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
- Weather information for different cities.
- Search functionality.

### 6. Community Reports
- Submit flood-related reports.
- Add location and description.
- Select severity level.
- View submitted reports.

### 7. Reports & History
- View report history.
- Filter reports by status.
- Search reports.
- Export reports as CSV.

### 8. Profile & Settings
- Update personal information.
- Manage notification preferences.
- View account information.

## Installation and Setup

### Prerequisites
- Node.js
- npm
- Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone https://github.com/eshasaleem09/FloodLens.git
cd FloodLens/frontend
npm install
npm run dev
```

### Step 2: Navigate to Frontend

```bash
cd FloodLens/frontend
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Start Development Server

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## Production Build

To generate a production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## Project Structure

```text
frontend/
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
│   ├── utils/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── package.json
└── README.md

```

## Important Note

This frontend currently uses sample data and browser localStorage for demonstration purposes. Live weather feeds, real-time sensor integration, secure backend authentication, and persistent database storage require backend integration.

## Developer

Developed as part of the U Devs Full Stack Development Internship Program.

**Project:** FloodLens – Urban Flood Monitoring & Community-Based Early Warning System.