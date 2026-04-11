# LabWatch Dashboard

## Overview
LabWatch Dashboard is a React-based monitoring application that displays real-time system status data. The app fetches data from a public API and presents overall system health, monitored services, active incidents, and scheduled maintenance in a structured dashboard layout.

This project demonstrates the ability to work with asynchronous data, manage state in React, and build a clean, user-friendly interface.

---

## API Used
**GitHub Status API**  
https://www.githubstatus.com/api/v2/summary.json

---

## Features

- Fetches real-time data from a public API
- Uses `useEffect` to automatically load data on component mount
- Includes a **Refresh Data** button to trigger new API requests
- Displays a loading state while data is being fetched
- Handles and displays errors if the API request fails
- Dynamically renders:
  - Overall system status
  - Monitored services
  - Active incidents
  - Scheduled maintenance
- Color-coded status indicators (green, orange, red)
- Responsive grid layout for services
- Styled UI resembling a real monitoring dashboard

---

## Technologies Used

- React (Functional Components)
- JavaScript (ES6+)
- CSS (Custom styling)
- Fetch API

---

 ## Technical Challenge
One challenge I encountered was handling asynchronous data safely before rendering it in the UI. Initially, the application attempted to access properties on `null` before the API response had been loaded, which resulted in runtime errors.

I resolved this by implementing a loading state using `useState` and applying conditional rendering. This ensured that the UI only attempts to access and display data once it has been successfully fetched.

---

## What I Learned
- How to use `useEffect` to manage side effects such as API calls  
- How to manage application state using `useState`  
- How to implement loading and error states in a React application  
- How to dynamically render data from an external API  
- The importance of structuring UI for readability and user experience  

---

## Future Improvements
- Connect the dashboard to a custom backend (LabWatch project)  
- Add real-time updates using WebSockets or polling  
- Implement data visualizations (e.g., CPU and memory charts)  
- Improve filtering and search functionality for monitored services  

## Author - Derwin Bell