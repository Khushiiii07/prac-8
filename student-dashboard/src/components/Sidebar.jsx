// import React from "react";

// function Sidebar() {
//   return (
//     <aside style={{ width: "200px", background: "#222", color: "#fff", padding: "20px", height: "100vh" }}>
//       <h2>Dashboard</h2>
//       <ul style={{ listStyle: "none", marginTop: "20px" }}>
//         <li>Home</li>
//         <li>Students</li>
//         <li>Reports</li>
//       </ul>
//     </aside>
//   );
// }

// export default Sidebar;
import React, { useState } from "react";

function Sidebar({ onSelect }) {
  const [active, setActive] = useState("Home");

  const menuItems = ["Home", "Students", "Reports"];

  return (
    <aside
      style={{
        width: "200px",
        background: "#222",
        color: "#fff",
        padding: "20px",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <h2 style={{ marginBottom: "30px", textAlign: "center" }}>Dashboard</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {menuItems.map((item) => (
          <li
            key={item}
            onClick={() => {
              setActive(item);
              onSelect(item); // notify parent of active page
            }}
            style={{
              padding: "10px 15px",
              marginBottom: "10px",
              cursor: "pointer",
              borderRadius: "6px",
              backgroundColor: active === item ? "#0077b6" : "transparent",
              transition: "background-color 0.2s, transform 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            {item}
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default Sidebar;
