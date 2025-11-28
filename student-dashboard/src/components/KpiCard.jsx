// 
import React from "react";

function KpiCard({ title, value }) {
  return (
    <div
      style={{
        padding: "20px",
        background: "#0077b6",
        color: "#fff",
        width: "200px",
        borderRadius: "12px",
        textAlign: "center",
        boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
        cursor: "pointer",
        transition: "transform 0.2s, box-shadow 0.2s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "scale(1.05)";
        e.currentTarget.style.boxShadow = "0 8px 16px rgba(0,0,0,0.2)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.style.boxShadow = "0 4px 8px rgba(0,0,0,0.1)";
      }}
    >
      <h3 style={{ margin: "0 0 10px" }}>{title}</h3>
      <h2 style={{ margin: 0 }}>{value}</h2>
    </div>
  );
}

export default KpiCard;
