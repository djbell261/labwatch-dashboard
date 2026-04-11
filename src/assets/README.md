# LabWatch Dashboard

## Description
LabWatch Dashboard is a React-based monitoring interface that displays real-time system status data. It fetches data from an external API and presents overall system health, monitored services, active incidents, and scheduled maintenance in a clean, dashboard-style layout.

## API Used
GitHub Status API  
https://www.githubstatus.com/api/v2/summary.json

## Features
- Fetches real-time data using `useEffect`
- Refresh button to manually update data
- Loading and error state handling
- Dynamic rendering of services, incidents, and maintenance
- Color-coded system statuses (green, orange, red)
- Responsive grid layout for services
- Clean UI styled like a real monitoring dashboard

## How to Run Locally

```bash
git clone https://github.com/YOUR_USERNAME/labwatch-dashboard.git
cd labwatch-dashboard
npm install
npm run dev