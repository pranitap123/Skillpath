import * as React from "react";

interface Course {
  title: string;
  category: string;
  priceValue: number; // raw value in smallest unit (paise or cents)
  desc: string;
}

export default function CourseCard({ course, country }: { course: Course; country: string }) {
  const isIndia = country === "IN";
  
  // Format price based on country state (Paise vs Cents conversion/display)
  const formattedPrice = isIndia 
    ? `₹${(course.priceValue / 100).toLocaleString("en-IN")}` 
    : `$${(course.priceValue / 100).toFixed(2)}`;

  return (
    <div style={{ 
      backgroundColor: "#FFFFFF", 
      border: "1px solid rgba(0,0,0,0.08)", 
      borderRadius: "16px", 
      padding: "24px", 
      display: "flex", 
      flexDirection: "column", 
      justifyContent: "space-between", 
      boxShadow: "0 4px 20px rgba(0,0,0,0.02)",
      transition: "transform 0.2s ease, box-shadow 0.2s ease"
    }}>
      <div>
        <div style={{ height: "140px", backgroundColor: "#F4F4F5", borderRadius: "12px", marginBottom: "20px", display: "flex", alignItems: "center", justifyContent: "center", color: "#A1A1AA", fontSize: "14px" }}>
          Course Preview ({isIndia ? "Paise Mode" : "Cents Mode"})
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
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontSize: "18px", fontWeight: 700, color: "#5338F5" }}>
          {formattedPrice}
        </div>
        <div style={{ fontSize: "12px", color: "#71717A", background: "#F4F4F5", padding: "4px 8px", borderRadius: "6px" }}>
          {isIndia ? "🇮🇳 INR" : "🌍 USD"}
        </div>
      </div>
    </div>
  );
}