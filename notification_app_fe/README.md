# Campus Notifications System

A responsive frontend application built with Next.js and Material UI for managing and viewing campus notifications.

## Features
- **All Notifications**: View a complete list of notifications with filtering and pagination.
- **Priority Notifications**: View the top 10 most important notifications based on custom priority logic.
- **Priority Logic**: Notifications are ranked by type (Placement > Result > Event) and then by date.
- **Status Tracking**: Track "viewed" vs "new" status locally.
- **Responsive Design**: Optimized for both desktop and mobile devices.

## Tech Stack
- **Framework**: Next.js
- **UI Library**: Material UI (MUI)
- **API Client**: Axios
- **Date Utilities**: date-fns

## Project Structure
- `notification_app_fe/`: Frontend application code.
- `notification_app_be/`: Placeholder for backend services.
- `logging_middleware/`: Placeholder for logging utilities.
- `notification_system_design.md`: Design documentation for the system.

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- npm or yarn

### Installation
1. Navigate to the frontend directory:
   ```bash
   cd notification_app_fe
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application
1. Start the development server:
   ```bash
   npm run dev
   ```
2. Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Integration
The application fetches data from: `http://20.207.122.201/evaluation-service/notifications`

Query parameters supported:
- `limit`: Number of notifications per page.
- `page`: Page number for pagination.
- `notification_type`: Filter by type (Event, Result, Placement).
