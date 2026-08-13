import * as React from "react";
import ImmersiveHero from "./ImmersiveHero";
import CourseGrid from "./CourseGrid";

interface Course {
  courseName: string; courseCode: string; description: string;
  mainCategory: string; shortCourse: string; courseType: string;
  pricePaise: number; priceUsdCents: number; refundable: boolean;
}

// ── Course detail view ────────────────────────────────────────────────────────
function CourseDetail({ course, countryCode, onBack }: {
  course: Course; countryCode: string; onBack: () => void;
}) {
  const FONT = "-apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', sans-serif";
  const isIndia = countryCode === "IN";
  const price = isIndia
    ? `₹${(course.pricePaise / 100).toLocaleString("en-IN")}`
    : `$${(course.priceUsdCents / 100).toFixed(2)}`;

  // Scroll to top when detail opens
  React.useEffect(() => { window.scrollTo({ top: 0, behavior: "smooth" }); }, []);

  const infoItems = [
    { icon: "📚", label: "Category",    value: course.mainCategory },
    { icon: "🎯", label: "Format",      value: course.shortCourse  },
    { icon: "⭐", label: "Type",        value: course.courseType   },
    { icon: "🔒", label: "Refund",      value: course.refundable ? "30-day guarantee" : "Non-refundable" },
  ];

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#03030A", fontFamily: FONT, color: "#FFFFFF", overflowX: "hidden" }}>
      <style>{`
        @keyframes sp-grad-shift { 0%,100%{background-position:0% 50%} 50%{background-position:100% 50%} }
        .sp-grad { background:linear-gradient(135deg,#C77DFF 0%,#7C3AED 30%,#2563EB 65%,#06B6D4 100%); background-size:300% 300%; -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; animation:sp-grad-shift 5s ease infinite; }
        .sp-back:hover { background: rgba(255,255,255,0.1) !important; }
        .sp-enroll:hover { opacity:0.88; transform:translateY(-2px); box-shadow: 0 16px 48px rgba(124,58,237,0.55) !important; }
        .sp-info-card:hover { border-color: rgba(124,58,237,0.3) !important; background: rgba(124,58,237,0.06) !important; }
      `}</style>

      {/* ── Nav ── */}
      <nav style={{ position: "sticky", top: 0, zIndex: 100, height: "64px", display: "flex", alignItems: "center", padding: "0 clamp(20px,5vw,80px)", backgroundColor: "rgba(3,3,10,0.9)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <button
          className="sp-back"
          onClick={onBack}
          style={{ display: "flex", alignItems: "center", gap: "8px", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "#FFFFFF", padding: "8px 16px", borderRadius: "10px", cursor: "pointer", fontFamily: FONT, fontSize: "14px", fontWeight: 600, transition: "background 0.2s" }}
        >
          ← Back to courses
        </button>
        <span style={{ marginLeft: "20px", fontSize: "18px", fontWeight: 900, letterSpacing: "-0.04em" }}>Skillpath</span>
      </nav>

      {/* ── Hero band ── */}
      <div style={{ position: "relative", padding: "60px clamp(20px,5vw,80px) 50px", overflow: "hidden" }}>
        {/* Background gradient */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(124,58,237,0.12) 0%, rgba(37,99,235,0.08) 50%, rgba(6,182,212,0.06) 100%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "1px", background: "linear-gradient(90deg, transparent, rgba(124,58,237,0.4), rgba(6,182,212,0.3), transparent)" }} />

        <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative" }}>
          {/* Badges */}
          <div style={{ display: "flex", gap: "10px", marginBottom: "20px", flexWrap: "wrap" }}>
            <span style={{ fontSize: "11px", fontWeight: 700, color: "#A78BFA", backgroundColor: "rgba(124,58,237,0.12)", border: "1px solid rgba(124,58,237,0.2)", padding: "5px 12px", borderRadius: "100px", textTransform: "uppercase", letterSpacing: "0.09em" }}>
              {course.mainCategory}
            </span>
            <span style={{ fontSize: "11px", fontWeight: 600, color: "rgba(255,255,255,0.45)", backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", padding: "5px 12px", borderRadius: "100px", textTransform: "uppercase", letterSpacing: "0.07em" }}>
              {course.courseType}
            </span>
          </div>

          {/* Title */}
          <h1 style={{ fontSize: "clamp(32px, 5vw, 60px)", fontWeight: 900, letterSpacing: "-0.035em", lineHeight: 1.05, margin: "0 0 16px 0", maxWidth: "800px", color: "#FFFFFF" }}>
            {course.courseName}
          </h1>
          <p style={{ fontSize: "16px", color: "rgba(255,255,255,0.45)", maxWidth: "560px", lineHeight: 1.6, margin: 0 }}>
            {course.description}
          </p>
        </div>
      </div>

      {/* ── Content ── */}
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px clamp(20px,5vw,80px) 80px", display: "flex", gap: "40px", flexWrap: "wrap", alignItems: "flex-start" }}>

        {/* Left: details */}
        <div style={{ flex: "1 1 420px" }}>

          {/* Info grid */}
          <h2 style={{ fontSize: "13px", fontWeight: 700, color: "rgba(255,255,255,0.35)", textTransform: "uppercase", letterSpacing: "0.1em", margin: "0 0 16px 0" }}>
            Course details
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "12px", marginBottom: "40px" }}>
            {infoItems.map(item => (
              <div
                key={item.label}
                className="sp-info-card"
                style={{ backgroundColor: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "12px", padding: "16px", transition: "all 0.2s" }}
              >
                <div style={{ fontSize: "20px", marginBottom: "8px" }}>{item.icon}</div>
                <div style={{ fontSize: "11px", fontWeight: 700, color: "rgba(255,255,255,0.35)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "4px" }}>{item.label}</div>
                <div style={{ fontSize: "14px", fontWeight: 600, color: "#FFFFFF" }}>{item.value}</div>
              </div>
            ))}
          </div>

          {/* What you'll get */}
          <h2 style={{ fontSize: "13px", fontWeight: 700, color: "rgba(255,255,255,0.35)", textTransform: "uppercase", letterSpacing: "0.1em", margin: "0 0 16px 0" }}>
            What's included
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {[
              "Full access to all course material",
              "Practical, project-based curriculum",
              "Self-paced — learn on your schedule",
              course.refundable ? "30-day money-back guarantee, no questions asked" : "Lifetime access to all updates",
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                <div style={{ width: 20, height: 20, borderRadius: "50%", background: "linear-gradient(135deg, #7C3AED, #2563EB)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: "1px", fontSize: "10px" }}>✓</div>
                <span style={{ fontSize: "14px", color: "rgba(255,255,255,0.65)", lineHeight: 1.5 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: pricing card */}
        <div style={{ flex: "0 0 320px", minWidth: "280px", position: "sticky", top: "84px" }}>
          <div style={{ background: "linear-gradient(135deg, rgba(124,58,237,0.6), rgba(37,99,235,0.6), rgba(6,182,212,0.5))", padding: "1px", borderRadius: "20px", boxShadow: "0 24px 60px rgba(124,58,237,0.2)" }}>
            <div style={{ backgroundColor: "#0A0A18", borderRadius: "19px", padding: "28px" }}>
              {/* Price */}
              <div style={{ marginBottom: "6px" }}>
                <div style={{ fontSize: "11px", fontWeight: 700, color: "rgba(255,255,255,0.35)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "8px" }}>
                  {isIndia ? "Price (India)" : "Price (USD)"}
                </div>
                <div className="sp-grad" style={{ fontSize: "44px", fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 1 }}>
                  {price}
                </div>
              </div>

              {/* Refundable badge */}
              {course.refundable && (
                <div style={{ display: "flex", alignItems: "center", gap: "7px", backgroundColor: "rgba(74,222,128,0.07)", border: "1px solid rgba(74,222,128,0.2)", padding: "8px 12px", borderRadius: "8px", marginBottom: "20px", marginTop: "14px" }}>
                  <span style={{ fontSize: "14px" }}>✓</span>
                  <span style={{ fontSize: "12px", fontWeight: 700, color: "#4ADE80" }}>30-day money-back guarantee</span>
                </div>
              )}

              {/* Enroll CTA */}
              <button
                className="sp-enroll"
                onClick={() => alert(`Enrolled in ${course.courseName}! 🎉`)}
                style={{ width: "100%", padding: "16px", background: "linear-gradient(135deg, #7C3AED, #2563EB)", color: "#FFFFFF", border: "none", borderRadius: "12px", fontSize: "16px", fontWeight: 800, cursor: "pointer", fontFamily: FONT, letterSpacing: "-0.01em", marginTop: course.refundable ? "0" : "20px", boxShadow: "0 8px 32px rgba(124,58,237,0.4)", transition: "all 0.2s" }}
              >
                Enroll now →
              </button>

              {/* Divider + meta */}
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)", marginTop: "20px", paddingTop: "16px", display: "flex", flexDirection: "column", gap: "10px" }}>
                {[
                  { icon: "⚡", text: `${course.shortCourse} track` },
                  { icon: "🔓", text: "Full lifetime access" },
                  { icon: "📱", text: "Access on any device" },
                ].map(({ icon, text }) => (
                  <div key={text} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <span style={{ fontSize: "14px" }}>{icon}</span>
                    <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.45)", fontWeight: 500 }}>{text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Main Landing Page ─────────────────────────────────────────────────────────
export default function LandingPage() {
  const [scrolled, setScrolled] = React.useState(false);
  const [selected, setSelected] = React.useState<{ course: Course; countryCode: string } | null>(null);

  React.useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  // ── Detail view ──
  if (selected) {
    return <CourseDetail course={selected.course} countryCode={selected.countryCode} onBack={() => setSelected(null)} />;
  }

  // ── Landing page ──
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#03030A", fontFamily: "-apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', sans-serif", color: "#FFFFFF", overflowX: "hidden" }}>
      <style>{`
        *, *::before, *::after { box-sizing: border-box; }
        body { margin: 0; }
        ::selection { background: rgba(124,58,237,0.3); }

        .sp-grad { background:linear-gradient(135deg,#C77DFF 0%,#7C3AED 30%,#2563EB 65%,#06B6D4 100%); background-size:300% 300%; -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; animation:sp-grad-shift 5s ease infinite; }
        @keyframes sp-grad-shift { 0%,100%{background-position:0% 50%} 50%{background-position:100% 50%} }
        @keyframes sp-orb1 { 0%,100%{transform:translate(0,0) scale(1)} 33%{transform:translate(80px,-100px) scale(1.12)} 66%{transform:translate(-50px,60px) scale(0.92)} }
        @keyframes sp-orb2 { 0%,100%{transform:translate(0,0) scale(1)} 33%{transform:translate(-90px,70px) scale(0.88)} 66%{transform:translate(60px,-50px) scale(1.08)} }
        @keyframes sp-orb3 { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(40px,90px) scale(1.06)} }
        @keyframes sp-pulse { 0%,100%{opacity:1;box-shadow:0 0 0 0 rgba(124,58,237,0.6)} 50%{opacity:0.5;box-shadow:0 0 0 6px rgba(124,58,237,0)} }

        .sp-btn-primary { padding:15px 32px; background:linear-gradient(135deg,#7C3AED,#2563EB); color:#fff; border:none; border-radius:12px; font-size:15px; font-weight:700; cursor:pointer; font-family:inherit; letter-spacing:-0.01em; box-shadow:0 8px 32px rgba(124,58,237,0.4); transition:transform 0.2s,box-shadow 0.2s; position:relative; overflow:hidden; }
        .sp-btn-primary:hover { transform:translateY(-2px); box-shadow:0 14px 44px rgba(124,58,237,0.55); }
        .sp-btn-primary::before { content:''; position:absolute; inset:0; background:linear-gradient(135deg,rgba(255,255,255,0.12),transparent); opacity:0; transition:opacity 0.2s; }
        .sp-btn-primary:hover::before { opacity:1; }
        .sp-btn-ghost { padding:15px 28px; background:rgba(255,255,255,0.05); color:rgba(255,255,255,0.85); border:1px solid rgba(255,255,255,0.1); border-radius:12px; font-size:15px; font-weight:600; cursor:pointer; font-family:inherit; transition:background 0.2s,border-color 0.2s; }
        .sp-btn-ghost:hover { background:rgba(255,255,255,0.09); border-color:rgba(255,255,255,0.2); }
        .sp-nav-link { background:none; border:none; color:rgba(255,255,255,0.45); font-size:14px; font-weight:500; cursor:pointer; font-family:inherit; padding:0; transition:color 0.15s; }
        .sp-nav-link:hover { color:#fff; }
        .sp-footer-link { color:rgba(255,255,255,0.3); font-size:14px; text-decoration:none; transition:color 0.15s; font-weight:500; }
        .sp-footer-link:hover { color:rgba(255,255,255,0.7); }
        select option { background:#0A0A18; color:#fff; }
      `}</style>

      {/* NAV */}
      <nav style={{ position:"sticky", top:0, zIndex:100, height:"64px", display:"flex", alignItems:"center", justifyContent:"space-between", padding:"0 clamp(20px,5vw,80px)", backgroundColor:scrolled?"rgba(3,3,10,0.88)":"transparent", backdropFilter:scrolled?"blur(24px)":"none", WebkitBackdropFilter:scrolled?"blur(24px)":"none", borderBottom:scrolled?"1px solid rgba(255,255,255,0.06)":"1px solid transparent", transition:"all 0.35s ease" }}>
        <div style={{ display:"flex", alignItems:"center", gap:"10px" }}>
          <div style={{ width:32, height:32, borderRadius:"9px", background:"linear-gradient(135deg,#7C3AED,#2563EB)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"16px", boxShadow:"0 4px 16px rgba(124,58,237,0.5)" }}>⚡</div>
          <span style={{ fontSize:"18px", fontWeight:900, letterSpacing:"-0.04em" }}>Skillpath</span>
        </div>
        <div style={{ display:"flex", gap:"28px" }}>
          {[{ label:"Courses", id:"courses-section" }, { label:"About", id:"" }, { label:"Pricing", id:"" }].map(({ label, id }) => (
            <button key={label} className="sp-nav-link" onClick={() => id && scrollTo(id)}>{label}</button>
          ))}
        </div>
        <button className="sp-btn-primary" onClick={() => scrollTo("courses-section")} style={{ padding:"9px 20px", fontSize:"13px", borderRadius:"10px" }}>Get started</button>
      </nav>

      {/* HERO */}
      <header style={{ position:"relative", minHeight:"calc(100vh - 64px)", display:"flex", alignItems:"center", overflow:"hidden" }}>
        <div style={{ position:"absolute", inset:0, pointerEvents:"none", overflow:"hidden" }}>
          <div style={{ position:"absolute", width:800, height:800, borderRadius:"50%", background:"radial-gradient(circle,rgba(124,58,237,0.22) 0%,transparent 65%)", top:-250, left:-200, filter:"blur(70px)", animation:"sp-orb1 20s ease-in-out infinite" }} />
          <div style={{ position:"absolute", width:700, height:700, borderRadius:"50%", background:"radial-gradient(circle,rgba(6,182,212,0.14) 0%,transparent 65%)", bottom:-200, right:-150, filter:"blur(60px)", animation:"sp-orb2 25s ease-in-out infinite" }} />
          <div style={{ position:"absolute", width:500, height:500, borderRadius:"50%", background:"radial-gradient(circle,rgba(37,99,235,0.12) 0%,transparent 65%)", top:"35%", left:"35%", filter:"blur(55px)", animation:"sp-orb3 17s ease-in-out infinite" }} />
          <div style={{ position:"absolute", inset:0, backgroundImage:"linear-gradient(rgba(255,255,255,0.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.025) 1px,transparent 1px)", backgroundSize:"60px 60px" }} />
          <div style={{ position:"absolute", top:0, left:0, right:0, height:1, background:"linear-gradient(90deg,transparent,rgba(124,58,237,0.6),rgba(6,182,212,0.4),transparent)" }} />
        </div>

        <div style={{ maxWidth:"1200px", width:"100%", margin:"0 auto", padding:"80px clamp(20px,5vw,80px)", display:"flex", flexWrap:"wrap", alignItems:"center", gap:"60px", position:"relative", zIndex:1 }}>
          <div style={{ flex:"1 1 420px" }}>
            <div style={{ display:"inline-flex", alignItems:"center", gap:"8px", backgroundColor:"rgba(124,58,237,0.1)", border:"1px solid rgba(124,58,237,0.22)", padding:"7px 16px", borderRadius:"100px", marginBottom:"28px" }}>
              <div style={{ width:7, height:7, borderRadius:"50%", backgroundColor:"#7C3AED", animation:"sp-pulse 1.8s ease-in-out infinite" }} />
              <span style={{ fontSize:"12px", fontWeight:600, color:"#C77DFF", letterSpacing:"0.04em" }}>Courses updated live from API</span>
            </div>
            <h1 style={{ fontSize:"clamp(42px,6vw,78px)", fontWeight:900, lineHeight:1.02, letterSpacing:"-0.04em", margin:"0 0 4px 0", color:"#FFFFFF" }}>Learn skills that</h1>
            <h1 style={{ fontSize:"clamp(42px,6vw,78px)", fontWeight:900, lineHeight:1.02, letterSpacing:"-0.04em", margin:"0 0 22px 0" }}><span className="sp-grad">actually matter.</span></h1>
            <p style={{ fontSize:"clamp(15px,1.6vw,18px)", color:"rgba(255,255,255,0.48)", margin:"0 0 38px 0", lineHeight:1.65, maxWidth:"400px" }}>
              Curated programs for people who want to ship, not just study. Prices pulled live — no refresh needed.
            </p>
            <div style={{ display:"flex", gap:"12px", flexWrap:"wrap" }}>
              <button className="sp-btn-primary" onClick={() => scrollTo("courses-section")}>Browse courses →</button>
              <button className="sp-btn-ghost">Watch demo</button>
            </div>
            <div style={{ display:"flex", marginTop:"52px", flexWrap:"wrap" }}>
              {[{ value:"14,820+", label:"Active learners" }, { value:"94.2%", label:"Completion rate" }, { value:"200+ hrs", label:"Content" }].map((s, i) => (
                <div key={s.label} style={{ paddingRight:i<2?"32px":0, marginRight:i<2?"32px":0, borderRight:i<2?"1px solid rgba(255,255,255,0.07)":"none" }}>
                  <div className="sp-grad" style={{ fontSize:"clamp(20px,2.4vw,28px)", fontWeight:900, letterSpacing:"-0.025em", marginBottom:"3px" }}>{s.value}</div>
                  <div style={{ fontSize:"11px", fontWeight:600, color:"rgba(255,255,255,0.3)", textTransform:"uppercase", letterSpacing:"0.09em" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ flex:"1 1 340px", height:"440px", minWidth:"280px" }}>
            <ImmersiveHero />
          </div>
        </div>
      </header>

      <div style={{ height:1, background:"linear-gradient(90deg,transparent,rgba(255,255,255,0.06),transparent)", maxWidth:1200, margin:"0 auto" }} />

      {/* COURSES */}
      <section id="courses-section" style={{ padding:"80px clamp(20px,5vw,80px)", maxWidth:1200, margin:"0 auto" }}>
        <CourseGrid
          sectionTitle="Featured Programs"
          accentColor="#7C3AED"
          onSelect={(course, countryCode) => setSelected({ course, countryCode })}
        />
      </section>

      <div style={{ height:1, background:"linear-gradient(90deg,transparent,rgba(255,255,255,0.06),transparent)", maxWidth:1200, margin:"0 auto" }} />

      {/* FOOTER */}
      <footer style={{ padding:"32px clamp(20px,5vw,80px)", maxWidth:1200, margin:"0 auto" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:"16px" }}>
          <div style={{ display:"flex", alignItems:"center", gap:"10px" }}>
            <div style={{ width:26, height:26, borderRadius:"7px", background:"linear-gradient(135deg,#7C3AED,#2563EB)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"13px", boxShadow:"0 4px 12px rgba(124,58,237,0.4)" }}>⚡</div>
            <span style={{ fontSize:"16px", fontWeight:900, letterSpacing:"-0.04em" }}>Skillpath</span>
          </div>
          <div style={{ display:"flex", gap:"28px" }}>
            {["Privacy","Terms","Contact"].map(l => <a key={l} href="#" className="sp-footer-link">{l}</a>)}
          </div>
          <div style={{ fontSize:"12px", color:"rgba(255,255,255,0.18)" }}>© {new Date().getFullYear()} Skillpath</div>
        </div>
      </footer>
    </div>
  );
}