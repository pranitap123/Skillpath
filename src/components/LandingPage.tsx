import * as React from "react";

export default function LandingPage() {
  const [isMounted, setIsMounted] = React.useState(false);
  const [isHovered, setIsHovered] = React.useState(false);
  const [selectedCourse, setSelectedCourse] = React.useState<any>(null);

  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return <div style={{ width: "100%", minHeight: "100vh", backgroundColor: "#F9F9F8" }} />;
  }

  const courses = [
    { title: "How To YouTube", category: "Content Creation", price: "₹1,999.00", desc: "From concept to creation, learn how to build, grow, and monetize a YouTube channel." },
    { title: "Instagram Growth Lab", category: "Social Media", price: "₹1,499.00", desc: "Master Reels, carousels, and community building with a repeatable framework." },
    { title: "Podcast Launchpad", category: "Audio", price: "₹1,799.00", desc: "Plan, record, edit, and publish a podcast from scratch with guest workflows." },
    { title: "Freelance Client OS", category: "Business", price: "₹999.00", desc: "Win better clients, scope projects clearly, and run deliveries without chaos." },
    { title: "Notion Second Brain", category: "Productivity", price: "₹799.00", desc: "Build a personal knowledge system in Notion for notes, projects, and weekly reviews." },
    { title: "Email Marketing Craft", category: "Marketing", price: "₹1,299.00", desc: "Write welcome sequences, launch emails, and nurture flows that convert." }
  ];

  const scrollToCourses = () => {
    const section = document.getElementById("courses-section");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  // IF A COURSE IS SELECTED, SHOW COURSE DETAILS VIEW
  if (selectedCourse) {
    return (
      <div style={{ width: "100%", minHeight: "100vh", backgroundColor: "#F9F9F8", fontFamily: "system-ui, -apple-system, sans-serif", color: "#111111" }}>
        <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 48px", borderBottom: "1px solid rgba(0,0,0,0.05)", backgroundColor: "#FFFFFF" }}>
          <div style={{ fontSize: "20px", fontWeight: 700, letterSpacing: "-1px", cursor: "pointer" }} onClick={() => setSelectedCourse(null)}>Skillpath</div>
          <button onClick={() => setSelectedCourse(null)} style={{ backgroundColor: "#F4F4F5", color: "#111111", border: "none", padding: "10px 20px", borderRadius: "8px", fontWeight: 600, cursor: "pointer" }}>
            &larr; Back to Courses
          </button>
        </nav>

        <main style={{ maxWidth: "800px", margin: "60px auto", padding: "0 24px" }}>
          <div style={{ display: "inline-block", backgroundColor: "#EEF2FF", color: "#5338F5", fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700, padding: "6px 14px", borderRadius: "20px", marginBottom: "16px" }}>
            {selectedCourse.category}
          </div>
          <h1 style={{ fontSize: "clamp(36px, 4vw, 48px)", fontWeight: 800, letterSpacing: "-0.02em", margin: "0 0 16px 0" }}>
            {selectedCourse.title}
          </h1>
          <p style={{ fontSize: "18px", color: "#555555", lineHeight: 1.6, margin: "0 0 32px 0" }}>
            {selectedCourse.desc} This comprehensive program equips you with actionable frameworks, professional templates, and expert guidance to master the domain.
          </p>

          <div style={{ backgroundColor: "#FFFFFF", border: "1px solid rgba(0,0,0,0.08)", borderRadius: "20px", padding: "32px", display: "flex", justifyContent: "space-between", alignItems: "center", boxShadow: "0 10px 30px rgba(0,0,0,0.03)", flexWrap: "wrap", gap: "20px" }}>
            <div>
              <div style={{ fontSize: "13px", color: "#71717A", textTransform: "uppercase", marginBottom: "4px" }}>Enrollment Investment</div>
              <div style={{ fontSize: "32px", fontWeight: 800, color: "#5338F5" }}>{selectedCourse.price}</div>
            </div>
            <button 
              onClick={() => alert(`Successfully enrolled in ${selectedCourse.title}!`)}
              style={{ backgroundColor: "#5338F5", color: "white", border: "none", padding: "16px 36px", borderRadius: "12px", fontSize: "16px", fontWeight: 600, cursor: "pointer", boxShadow: "0 8px 20px rgba(83, 56, 245, 0.25)" }}
            >
              Enroll Now &rarr;
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div style={{ width: "100%", backgroundColor: "#F9F9F8", fontFamily: "system-ui, -apple-system, sans-serif", color: "#111111", overflowX: "hidden" }}>
      
      {/* NAVIGATION */}
      <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 48px", borderBottom: "1px solid rgba(0,0,0,0.05)" }}>
        <div style={{ fontSize: "20px", fontWeight: 700, letterSpacing: "-1px" }}>Skillpath</div>
        <div style={{ display: "flex", gap: "32px", fontSize: "14px", color: "#555555" }}>
          <span style={{ cursor: "pointer" }} onClick={scrollToCourses}>Courses</span>
          <span style={{ cursor: "pointer" }}>Learning Paths</span>
          <span style={{ cursor: "pointer" }}>About</span>
        </div>
        <button style={{ backgroundColor: "#5338F5", color: "white", border: "none", padding: "10px 20px", borderRadius: "8px", fontWeight: 600, cursor: "pointer" }}>
          Sign In
        </button>
      </nav>

      {/* HERO SECTION */}
      <header style={{ display: "flex", flexWrap: "wrap", alignItems: "center", maxWidth: "1200px", margin: "0 auto", padding: "40px 24px 60px 24px", gap: "40px" }}>
        <div style={{ flex: "1 1 450px" }}>
          <div style={{ display: "inline-block", backgroundColor: "#EEF2FF", color: "#5338F5", fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700, padding: "6px 14px", borderRadius: "20px", marginBottom: "16px" }}>
            ✨ Next-Gen Education Platform
          </div>
          <h1 style={{ fontSize: "clamp(40px, 5vw, 64px)", fontWeight: 800, lineHeight: 1.05, letterSpacing: "-0.03em", margin: "0 0 20px 0" }}>
            Build skills that move you forward.
          </h1>
          <p style={{ fontSize: "18px", color: "#555555", margin: "0 0 32px 0", lineHeight: 1.5 }}>
            Premium, career-oriented learning systems built by industry experts. Turn theory into immediate execution.
          </p>
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
            <button onClick={scrollToCourses} style={{ backgroundColor: "#5338F5", color: "white", border: "none", padding: "14px 28px", borderRadius: "12px", fontSize: "16px", fontWeight: 600, cursor: "pointer", boxShadow: "0 8px 20px rgba(83, 56, 245, 0.25)" }}>
              Explore curriculum &rarr;
            </button>
            <button style={{ backgroundColor: "#FFFFFF", color: "#111111", border: "1px solid rgba(0,0,0,0.1)", padding: "14px 24px", borderRadius: "12px", fontSize: "16px", fontWeight: 600, cursor: "pointer" }}>
              View Syllabus
            </button>
          </div>
        </div>

        {/* IMMERSIVE HERO CARD */}
        <div style={{ flex: "1 1 500px", height: "420px" }}>
          <div 
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{
              width: "100%",
              height: "100%",
              background: "linear-gradient(135deg, #0F172A 0%, #1E1B4B 50%, #312E81 100%)",
              borderRadius: "28px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: "30px",
              position: "relative",
              overflow: "hidden",
              boxShadow: isHovered ? "0 40px 70px -15px rgba(15, 23, 42, 0.6)" : "0 30px 60px -15px rgba(15, 23, 42, 0.4)",
              transform: isHovered ? "translateY(-6px) scale(1.01)" : "translateY(0px) scale(1)",
              transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
              cursor: "pointer",
              border: "1px solid rgba(255, 255, 255, 0.1)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", zIndex: 2 }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <div style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#EF4444" }} />
                <div style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#F59E0B" }} />
                <div style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#10B981" }} />
              </div>
              <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.6)", background: "rgba(255,255,255,0.08)", padding: "4px 10px", borderRadius: "20px", backdropFilter: "blur(8px)" }}>
                Live Preview 🚀
              </div>
            </div>

            <div style={{ textAlign: "center", zIndex: 2, margin: "auto 0" }}>
              <div
                style={{
                  width: "64px",
                  height: "64px",
                  background: "linear-gradient(135deg, #6366F1 0%, #A855F7 100%)",
                  borderRadius: "18px",
                  margin: "0 auto 14px auto",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                  fontSize: "26px",
                  boxShadow: "0 15px 30px rgba(99, 102, 241, 0.4)",
                  transform: isHovered ? "scale(1.1)" : "scale(1)",
                  transition: "transform 0.3s ease",
                }}
              >
                ⚡
              </div>
              <div style={{ fontSize: "22px", fontWeight: 700, color: "#FFFFFF", marginBottom: "4px", letterSpacing: "-0.02em" }}>
                Immersive Learning Engine
              </div>
              <div style={{ fontSize: "13px", color: "rgba(255, 255, 255, 0.7)", maxWidth: "300px", margin: "0 auto" }}>
                Hover over this card to experience fluid component responsiveness and dynamic depth styling.
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "rgba(255, 255, 255, 0.06)", padding: "12px 18px", borderRadius: "14px", backdropFilter: "blur(12px)", zIndex: "2", border: "1px solid rgba(255,255,255,0.08)" }}>
              <div>
                <div style={{ fontSize: "10px", color: "rgba(255,255,255,0.5)", textTransform: "uppercase" }}>Active Students</div>
                <div style={{ fontSize: "15px", fontWeight: 700, color: "#FFFFFF" }}>14,820+</div>
              </div>
              <div style={{ width: "1px", height: "20px", backgroundColor: "rgba(255,255,255,0.15)" }} />
              <div>
                <div style={{ fontSize: "10px", color: "rgba(255,255,255,0.5)", textTransform: "uppercase" }}>Completion Rate</div>
                <div style={{ fontSize: "15px", fontWeight: 700, color: "#34D399" }}>94.2%</div>
              </div>
            </div>

            <div style={{ position: "absolute", width: "180px", height: "180px", background: "rgba(99, 102, 241, 0.25)", filter: "blur(50px)", borderRadius: "50%", top: "-40px", left: "-40px", pointerEvents: "none" }} />
            <div style={{ position: "absolute", width: "180px", height: "180px", background: "rgba(168, 85, 247, 0.2)", filter: "blur(50px)", borderRadius: "50%", bottom: "-40px", right: "-40px", pointerEvents: "none" }} />
          </div>
        </div>
      </header>

      {/* API COURSES SECTION */}
      <section id="courses-section" style={{ backgroundColor: "#FFFFFF", padding: "80px 24px", borderTop: "1px solid rgba(0,0,0,0.04)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "38px", fontWeight: 700, letterSpacing: "-0.02em", margin: "0 0 48px 0", textAlign: "center" }}>
            Curated programs
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "32px", width: "100%" }}>
            {courses.map((course, index) => (
              <div 
                key={index} 
                onClick={() => setSelectedCourse(course)}
                style={{ 
                  backgroundColor: "#FFFFFF", 
                  border: "1px solid rgba(0,0,0,0.08)", 
                  borderRadius: "16px", 
                  padding: "24px", 
                  display: "flex", 
                  flexDirection: "column", 
                  justifyContent: "space-between", 
                  boxShadow: "0 4px 20px rgba(0,0,0,0.02)",
                  cursor: "pointer",
                  transition: "all 0.2s ease"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = "0 12px 30px rgba(83, 56, 245, 0.1)";
                  e.currentTarget.style.borderColor = "#5338F5";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0px)";
                  e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.02)";
                  e.currentTarget.style.borderColor = "rgba(0,0,0,0.08)";
                }}
              >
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
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "18px", fontWeight: 700, color: "#5338F5" }}>
                    {course.price}
                  </span>
                  <span style={{ fontSize: "14px", fontWeight: 600, color: "#5338F5" }}>
                    View Course &rarr;
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ backgroundColor: "#F9F9F8", padding: "40px 24px", borderTop: "1px solid rgba(0,0,0,0.05)", textAlign: "center", color: "#A1A1AA", fontSize: "14px" }}>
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