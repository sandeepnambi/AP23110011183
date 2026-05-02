# Campus Notifications System

A comprehensive system designed to deliver and manage campus-wide notifications, including events, results, and placements. The system features a responsive frontend, a proxying backend, and specialized logging middleware.

## 🚀 Project Overview

The Campus Notifications System provides a centralized platform for students to stay updated with critical campus information. It prioritizes notifications based on importance (Placements > Results > Events) and tracks user engagement locally.

## 🛠️ Tech Stack

- **Frontend**: Next.js 14+ (App Router), Material UI (MUI), Axios
- **Backend**: Node.js, Express
- **Middleware**: Custom Axios-based logging utility
- **Styling**: Vanilla CSS, Material UI Components
- **Persistence**: Browser LocalStorage for "viewed" status tracking

## 📂 Repository Structure

```text
.
├── notification_app_fe/      # Next.js frontend application
├── notification_app_be/      # Node.js/Express backend service
├── logging_middleware/       # Shared logging utilities
└── notification_system_design.md # System architecture and design document
```

## 📋 Features

- **Priority-Based Sorting**: Automatically ranks Placements, Results, and Events.
- **Engagement Tracking**: Tracks "new" vs "viewed" status for every notification.
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop viewing.
- **Centralized Logging**: Specialized middleware for monitoring system activity.
- **Real-time Filters**: Filter notifications by category and status.

## ⚙️ Setup & Installation

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd notification_app_fe
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd notification_app_be
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm start
   ```

## 🏗️ Architecture

The system follows a modular architecture:
1. **Frontend**: Handles UI rendering and local state management via custom hooks.
2. **Backend**: Acts as a gateway to the evaluation API and handles authentication.
3. **Logging**: A standalone utility that can be integrated into both frontend and backend to send logs to a central service.

For more detailed technical information, see the [Design Document](file:///d:/Engineering/AP23110011183/notification_system_design.md).

## 📄 License
This project is for internal campus use.
