// import React from "react";
// import { students } from "../data/studentsData";

// function StudentTable() {
//   return (
//     <table border="1" cellPadding="10" style={{ width: "100%", marginTop: "20px" }}>
//       <thead>
//         <tr>
//           <th>Name</th>
//           <th>Attendance</th>
//           <th>Marks</th>
//           <th>Grade</th>
//           <th>Status</th>
//         </tr>
//       </thead>
//       <tbody>
//         {students.map((s, index) => (
//           <tr key={index} style={{ background: s.status === "Fail" ? "#ffcccc" : "white" }}>
//             <td>{s.name}</td>
//             <td>{s.attendance}%</td>
//             <td>{s.marks}</td>
//             <td>{s.grade}</td>
//             <td>{s.status}</td>
//           </tr>
//         ))}
//       </tbody>
//     </table>
//   );
// }

// export default StudentTable;
import React, { useState } from "react";
import { students } from "../data/studentsData";

function StudentTable() {
  const [data, setData] = useState(students);
  const [sortConfig, setSortConfig] = useState({ key: null, ascending: true });

  // Sorting function
  const sortBy = (key) => {
    const ascending = sortConfig.key === key ? !sortConfig.ascending : true;
    const sorted = [...data].sort((a, b) => {
      if (typeof a[key] === "string") {
        return ascending ? a[key].localeCompare(b[key]) : b[key].localeCompare(a[key]);
      } else {
        return ascending ? a[key] - b[key] : b[key] - a[key];
      }
    });
    setData(sorted);
    setSortConfig({ key, ascending });
  };

  return (
    <div style={{ marginTop: "20px", overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            {["name", "attendance", "marks", "grade", "status"].map((col) => (
              <th
                key={col}
                onClick={() => sortBy(col)}
                style={{
                  borderBottom: "2px solid #0077b6",
                  padding: "10px",
                  cursor: "pointer",
                  textTransform: "capitalize",
                  backgroundColor: "#f0f0f0",
                }}
              >
                {col} {sortConfig.key === col ? (sortConfig.ascending ? "↑" : "↓") : ""}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((s, index) => (
            <tr
              key={index}
              style={{
                backgroundColor: s.status === "Fail" ? "#ffcccc" : "white",
                transition: "background-color 0.2s",
              }}
            >
              <td style={{ padding: "8px" }}>{s.name}</td>
              <td style={{ padding: "8px" }}>{s.attendance}%</td>
              <td style={{ padding: "8px" }}>{s.marks}</td>
              <td style={{ padding: "8px" }}>{s.grade}</td>
              <td style={{ padding: "8px" }}>{s.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;
