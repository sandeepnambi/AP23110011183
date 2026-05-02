# Campus Notifications System Design

## Architecture Overview
The Campus Notifications System is a responsive frontend application built with Next.js and Material UI. It integrates with a RESTful API to fetch campus-wide notifications (Events, Results, Placements) and provides a personalized user experience by tracking "viewed" status locally.

## Components
1. **Notification Engine**: A custom hook (`useNotifications`) that manages the state of notifications, including fetching data from the API and tracking viewed items via `localStorage`.
2. **Priority Logic**: A utility that ranks notifications based on their type (Placement > Result > Event) and recency.
3. **UI Layer**:
   - **All Notifications Page**: Provides a paginated and filterable list of all notifications.
   - **Priority Notifications Page**: Displays the top 10 most critical notifications based on the priority logic.
   - **Notification Card**: A reusable component that visually distinguishes notification types and status.

## Data Flow
1. User navigates to the app.
2. The `useNotifications` hook fetches data from the external API.
3. Local storage is queried to identify which notifications have been previously viewed.
4. Notifications are rendered with appropriate badges and color coding.
5. Interaction (click) marks a notification as viewed, updating both local state and persistent storage.

## UI/UX Considerations
- **Color Coding**: 
  - Green for Placements
  - Blue for Results
  - Orange for Events
- **Responsiveness**: Fluid layout using Material UI's Grid system to ensure compatibility across mobile and desktop.
- **Priority Highlighting**: Visual cues (badges/icons) for high-priority items.

## Tech Stack
- **Framework**: Next.js 14+ (App Router)
- **UI Library**: Material UI (MUI)
- **State Management**: React Hooks (useState, useEffect, useCallback)
- **API Client**: Axios
- **Persistence**: LocalStorage
