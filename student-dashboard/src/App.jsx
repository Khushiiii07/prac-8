import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import KpiCard from "./components/KpiCard";
import PerformanceChart from "./components/PerformanceChart";
import StudentTable from "./components/StudentTable";

function App() {
  const [activePage, setActivePage] = useState("Home");

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* Sidebar with onSelect callback */}
      <Sidebar onSelect={(page) => setActivePage(page)} />

      <div style={{ flex: 1, padding: "20px" }}>
        <Navbar />

        {/* Conditional rendering based on activePage */}
        {activePage === "Home" && (
          <div>
            <h2>Dashboard Overview</h2>
            <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
              <KpiCard title="Avg Attendance" value="72%" />
              <KpiCard title="Avg Marks" value="65" />
              <KpiCard title="Total Pass" value="3" />
            </div>
          </div>
        )}

        {activePage === "Students" && (
          <div>
            <h2>Student List</h2>
            <StudentTable />
          </div>
        )}

        {activePage === "Reports" && (
          <div>
            <h2>Performance Chart</h2>
            <PerformanceChart />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
