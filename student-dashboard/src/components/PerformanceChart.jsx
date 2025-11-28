// import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
// import { students } from "../data/studentsData";

// function PerformanceChart() {
//   return (
//     <div style={{ marginTop: "20px" }}>
//       <BarChart width={500} height={300} data={students}>
//         <CartesianGrid strokeDasharray="3 3" />
//         <XAxis dataKey="name" />
//         <YAxis />
//         <Tooltip />
//         <Bar dataKey="marks" fill="#0077b6" />
//       </BarChart>
//     </div>
//   );
// }

// export default PerformanceChart;
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";
import { students } from "../data/studentsData";

function PerformanceChart() {
  return (
    <div style={{ marginTop: "20px", width: "100%", height: "350px", background: "#f5f5f5", padding: "20px", borderRadius: "12px" }}>
      <h2 style={{ marginBottom: "20px" }}>Student Performance</h2>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={students} margin={{ top: 20, right: 20, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#ccc" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip
            contentStyle={{ backgroundColor: "#0077b6", color: "#fff", borderRadius: "6px" }}
          />
          <Bar dataKey="marks" fill="#0077b6" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default PerformanceChart;
