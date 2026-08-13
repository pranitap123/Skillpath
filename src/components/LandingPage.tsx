import * as React from "react";
import CourseGrid from "./CourseGrid";
import ImmersiveHero from "./ImmersiveHero";

export default function LandingPage() {
  return (
    <div style={{ backgroundColor: "#F9F9F8", minHeight: "100vh", fontFamily: "system-ui, -apple-system, sans-serif", color: "#111111", overflowX: "hidden" }}>
      
      {/* NAVIGATION */}
      <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "24px 48px", borderBottom: "1px solid rgba(0,0,0,0.05)" }}>
        <div style={{ fontSize: "20px", fontWeight: 700, letterSpacing: "-1px" }}>Skillpath</div>
        <div style={{ display: "flex", gap: "32px", fontSize: "14px", color: "#555555" }}>
          <span style={{ cursor: "pointer" }}>Courses</span>
          <span style={{ cursor: "pointer" }}>Learning Paths</span>
          <span style={{ cursor: "pointer" }}>About</span>
        </div>
        <button style={{ backgroundColor: "#5338F5", color: "white", border: "none", padding: "10px 20px", borderRadius: "8px", fontWeight: 600, cursor: "pointer" }}>
          Sign In
        </button>
      </nav>

      {/* HERO SECTION */}
      <header style={{ display: "flex", flexWrap: "wrap", alignItems: "center", minHeight: "80vh", maxWidth: "1200px", margin: "0 auto", padding: "48px 24px" }}>
        
        {/* Hero Typography (Left) */}
        <div style={{ flex: "1 1 400px", paddingRight: "48px", marginBottom: "48px" }}>
          <div style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.1em", color: "#5338F5", fontWeight: 700, marginBottom: "16px" }}>
            A New Standard In Learning
          </div>
          <h1 style={{ fontSize: "clamp(48px, 6vw, 72px)", fontWeight: 700, lineHeight: 1.05, letterSpacing: "-0.03em", margin: "0 0 24px 0" }}>
            Build skills that move you forward.
          </h1>
          <p style={{ fontSize: "20px", color: "#555555", margin: "0 0 40px 0", lineHeight: 1.5 }}>
            Premium, career-oriented learning systems. Turn theory into execution.
          </p>
          <button style={{ backgroundColor: "#5338F5", color: "white", border: "none", padding: "16px 32px", borderRadius: "8px", fontSize: "16px", fontWeight: 600, cursor: "pointer", boxShadow: "0 4px 12px rgba(83, 56, 245, 0.2)" }}>
            Explore curriculum &rarr;
          </button>
        </div>

        {/* 3D Immersive Hero (Right) */}
        <div style={{ flex: "1 1 500px", height: "500px", position: "relative" }}>
          <ImmersiveHero />
        </div>
      </header>

      {/* API COURSES SECTION */}
      <section style={{ backgroundColor: "#FFFFFF", padding: "120px 24px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "48px", fontWeight: 600, letterSpacing: "-0.02em", margin: "0 0 64px 0", textAlign: "center" }}>
            Curated programs
          </h2>
          
          {/* This is the actual test component! */}
          <CourseGrid />
          
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ backgroundColor: "#F9F9F8", padding: "48px 24px", borderTop: "1px solid rgba(0,0,0,0.05)", textAlign: "center", color: "#A1A1AA", fontSize: "14px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "24px" }}>
          <div>&copy; 2026 Skillpath Platform</div>
          <div style={{ display: "flex", gap: "24px" }}>
            <span style={{ cursor: "pointer" }}>About</span>
            <span style={{ cursor: "pointer" }}>Terms</span>
            <span style={{ cursor: "pointer" }}>Privacy</span>
          </div>
        </div>
      </footer>

    </div>
  );
}