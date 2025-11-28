
// import React from "react";

// function Navbar() {
//   return (
//     <header style={{ padding: "10px", background: "#0077b6", color: "#fff", display: "flex", justifyContent: "space-between" }}>
//       <h1>Student Performance Dashboard</h1>
//       <input type="text" placeholder="Search..." style={{ padding: "6px" }} />
//     </header>
//   );
// }

// export default Navbar;
import React, { useState } from "react";

function Navbar() {
  const [search, setSearch] = useState("");

  return (
    <header
      style={{
        padding: "10px 20px",
        background: "#0077b6",
        color: "#fff",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
        borderRadius: "0 0 10px 10px",
      }}
    >
      <h1 style={{ margin: 0, fontSize: "1.5em" }}>Student Performance Dashboard</h1>

      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "6px 10px",
          borderRadius: "6px",
          border: "none",
          outline: "none",
          transition: "width 0.3s",
          width: "150px",
        }}
        onFocus={(e) => (e.target.style.width = "250px")}
        onBlur={(e) => (e.target.style.width = "150px")}
      />
    </header>
  );
}

export default Navbar;
