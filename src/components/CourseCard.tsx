import * as React from "react";

export default function CourseCard({ course }: { course: { title: string; category: string; price: string; desc: string } }) {
  return (
    <div style={{ backgroundColor: "#FFFFFF", border: "1px solid rgba(0,0,0,0.08)", borderRadius: "16px", padding: "24px", display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "0 4px 20px rgba(0,0,0,0.02)" }}>
      <div>
        <div style={{ height: "140px", backgroundColor: "#F4F4F5", borderRadius: "12px", marginBottom: "20px", display: "flex", alignItems: "center", justifyContent: "center", color: "#A1A1AA", fontSize: "14px" }}>
          Course Preview
        </div>
        <div style={{ fontSize: "12px", color: "#5338F5", fontWeight: 700, marginBottom: "8px", textTransform: "uppercase" }}>
          {course.category}
        </div>
        <h3 style={{ fontSize: "20px", fontWeight: 600, color: "#111111", margin: "0 0 8px 0" }}>
          {course.title}
        </h3>
        <p style={{ fontSize: "14px", color: "#555555", lineHeight: 1.5, margin: "0 0 24px 0" }}>
          {course.desc}
        </p>
      </div>
      <div style={{ fontSize: "18px", fontWeight: 700, color: "#5338F5" }}>
        {course.price}
      </div>
    </div>
  );
}