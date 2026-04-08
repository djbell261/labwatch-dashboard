import { useEffect, useState } from 'react';
import './App.css';



function App() {
  const[dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  async function fetchDashboardData() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch('http://localhost:3000/api/dashboard');

      if (!response.ok) {
        throw new Error("Failed to fetch dashboard data");
      }

      const data = await response.json();
      setDashboardData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchDashboardData();
  }, []);

   
  return (
    <div className="App">
      <h1>Welcome to My App</h1>
      {loading && <p>Loading dashboard data...</p>}
      {error && <p>{error}</p>}
      
      {dashboardData && (<div>
        <p>Dashboard Data: {JSON.stringify(dashboardData)}</p>
        </div>
      )}
      <p>This is a simple React application.</p>
    </div>
  );
}

export default App;