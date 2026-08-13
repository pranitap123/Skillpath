import * as React from "react";

interface Course {
  courseName: string; courseCode: string; description: string;
  mainCategory: string; shortCourse: string; courseType: string;
  pricePaise: number; priceUsdCents: number; refundable: boolean;
}

export default function CourseCard({
  course, countryCode, accentColor = "#7C3AED", onSelect,
}: {
  course: Course; countryCode: string; accentColor?: string;
  onSelect?: (course: Course) => void;
}) {
  const [tilt, setTilt] = React.useState({ x: 0, y: 0 });
  const [hovered, setHovered] = React.useState(false);
  const [glow, setGlow] = React.useState({ x: 50, y: 50 });

  const isIndia = countryCode === "IN";
  const displayPrice = isIndia
    ? `₹${(course.pricePaise / 100).toLocaleString("en-IN")}`
    : `$${(course.priceUsdCents / 100).toFixed(2)}`;

  function onMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({ x: (y - 0.5) * -14, y: (x - 0.5) * 14 });
    setGlow({ x: x * 100, y: y * 100 });
  }

  return (
    // Outer wrapper: gradient border technique
    <div
      onMouseMove={onMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setTilt({ x: 0, y: 0 }); setHovered(false); }}
      onClick={() => onSelect?.(course)}
      style={{
        background: hovered
          ? "linear-gradient(135deg, rgba(124,58,237,0.7), rgba(37,99,235,0.7), rgba(6,182,212,0.6))"
          : "linear-gradient(135deg, #1C1C30, #1C1C30)",
        padding: "1px",
        borderRadius: "18px",
        transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: hovered
          ? "transform 0.1s ease, background 0.3s, box-shadow 0.3s"
          : "transform 0.55s cubic-bezier(0.16,1,0.3,1), background 0.3s, box-shadow 0.3s",
        boxShadow: hovered
          ? "0 20px 48px rgba(124,58,237,0.18), 0 6px 16px rgba(0,0,0,0.5)"
          : "0 4px 20px rgba(0,0,0,0.4)",
        cursor: "pointer",
      }}
    >
      <div style={{
        backgroundColor: "#0A0A18", borderRadius: "17px",
        padding: "22px 22px 20px",
        display: "flex", flexDirection: "column", minHeight: "248px",
        position: "relative", overflow: "hidden",
      }}>
        {/* Mouse-following glow */}
        <div style={{
          position: "absolute", width: "220px", height: "220px", borderRadius: "50%",
          background: `radial-gradient(circle, rgba(124,58,237,${hovered ? "0.09" : "0"}) 0%, transparent 70%)`,
          left: `calc(${glow.x}% - 110px)`, top: `calc(${glow.y}% - 110px)`,
          pointerEvents: "none",
          transition: hovered ? "left 0.08s, top 0.08s, background 0.3s" : "background 0.3s",
        }} />

        {/* Top row */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px", position: "relative" }}>
          <span style={{ fontSize: "10px", fontWeight: 700, color: "#A78BFA", textTransform: "uppercase", letterSpacing: "0.1em" }}>
            {course.mainCategory}
          </span>
          <span style={{ fontSize: "10px", fontWeight: 600, color: "rgba(255,255,255,0.22)", backgroundColor: "rgba(255,255,255,0.05)", padding: "3px 9px", borderRadius: "5px", textTransform: "uppercase", letterSpacing: "0.06em" }}>
            {course.courseType}
          </span>
        </div>

        {/* Name */}
        <h3 style={{ fontSize: "17px", fontWeight: 700, color: "#FFFFFF", margin: "0 0 10px 0", lineHeight: 1.3, letterSpacing: "-0.015em", position: "relative" }}>
          {course.courseName}
        </h3>

        {/* Description — 2-line clamp */}
        <p style={{
          fontSize: "13px", color: "rgba(255,255,255,0.38)", lineHeight: 1.65,
          margin: "0 0 20px 0", flexGrow: 1,
          display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical",
          overflow: "hidden", position: "relative",
        }}>
          {course.description}
        </p>

        {/* Footer */}
        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
          borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "14px",
          marginTop: "auto", position: "relative",
        }}>
          <div style={{
            fontSize: "22px", fontWeight: 800, letterSpacing: "-0.025em",
            background: hovered ? "linear-gradient(135deg, #C77DFF, #60A5FA, #22D3EE)" : "none",
            WebkitBackgroundClip: hovered ? "text" : "unset",
            WebkitTextFillColor: hovered ? "transparent" : "#FFFFFF",
            color: hovered ? "transparent" : "#FFFFFF",
            transition: "all 0.3s",
          }}>
            {displayPrice}
          </div>
          <div style={{ display: "flex", gap: "7px", alignItems: "center" }}>
            <span style={{ fontSize: "10px", color: "rgba(255,255,255,0.2)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>
              {course.shortCourse}
            </span>
            {course.refundable && (
              <span style={{ fontSize: "10px", fontWeight: 700, color: "#4ADE80", backgroundColor: "rgba(74,222,128,0.08)", border: "1px solid rgba(74,222,128,0.18)", padding: "3px 8px", borderRadius: "5px", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                Refundable
              </span>
            )}
          </div>
        </div>

        {/* "View course" hint on hover */}
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0,
          height: hovered ? "32px" : "0px",
          background: "linear-gradient(135deg, rgba(124,58,237,0.15), rgba(6,182,212,0.1))",
          display: "flex", alignItems: "center", justifyContent: "center",
          overflow: "hidden",
          transition: "height 0.25s ease",
          borderRadius: "0 0 17px 17px",
        }}>
          <span style={{ fontSize: "11px", fontWeight: 700, color: "rgba(255,255,255,0.6)", letterSpacing: "0.08em", textTransform: "uppercase" }}>
            View course →
          </span>
        </div>
      </div>
    </div>
  );
}