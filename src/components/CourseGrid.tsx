import * as React from "react";
import CourseCard from "./CourseCard";

interface Course {
  courseName: string; courseCode: string; description: string;
  mainCategory: string; shortCourse: string; courseType: string;
  pricePaise: number; priceUsdCents: number; refundable: boolean;
}

interface CourseGridProps {
  sectionTitle?: string;
  accentColor?: string;
  onSelect?: (course: Course, countryCode: string) => void;
}

// Exactly 3/2/1 columns — not auto-fit which can't guarantee this
function useColumns(): number {
  const get = () =>
    typeof window === "undefined" ? 3
    : window.innerWidth < 640 ? 1
    : window.innerWidth < 1024 ? 2
    : 3;
  const [cols, setCols] = React.useState(get);
  React.useEffect(() => {
    const h = () => setCols(get());
    window.addEventListener("resize", h);
    return () => window.removeEventListener("resize", h);
  }, []);
  return cols;
}

function SkeletonCard() {
  return (
    <div style={{ background: "linear-gradient(135deg,#1C1C30,#1C1C30)", padding: "1px", borderRadius: "18px" }}>
      <div style={{ backgroundColor: "#0A0A18", borderRadius: "17px", padding: "22px", height: "248px", overflow: "hidden", position: "relative" }}>
        <style>{`
          @keyframes sp-sweep{0%{background-position:-400% 0}100%{background-position:400% 0}}
          .sp-bone{background:linear-gradient(90deg,#141426 25%,#1C1C30 50%,#141426 75%);background-size:200% 100%;animation:sp-sweep 1.8s ease-in-out infinite;border-radius:4px}
        `}</style>
        <div className="sp-bone" style={{ height:10, width:"32%", marginBottom:18 }} />
        <div className="sp-bone" style={{ height:18, width:"78%", marginBottom:10 }} />
        <div className="sp-bone" style={{ height:12, width:"100%", marginBottom:7 }} />
        <div className="sp-bone" style={{ height:12, width:"62%", marginBottom:38 }} />
        <div className="sp-bone" style={{ height:1, width:"100%", marginBottom:18 }} />
        <div style={{ display:"flex", justifyContent:"space-between" }}>
          <div className="sp-bone" style={{ height:20, width:"27%" }} />
          <div className="sp-bone" style={{ height:20, width:"20%" }} />
        </div>
      </div>
    </div>
  );
}

export default function CourseGrid({
  sectionTitle = "Featured Programs",
  accentColor = "#7C3AED",
  onSelect,
}: CourseGridProps) {
  const [loading, setLoading]         = React.useState(true);
  const [error, setError]             = React.useState<string | null>(null);
  const [courses, setCourses]         = React.useState<Course[]>([]);
  const [countryCode, setCountryCode] = React.useState<string>("IN");
  const [countryFailed, setCountryFailed] = React.useState(false);
  const [search, setSearch]           = React.useState("");
  const [sortOrder, setSortOrder]     = React.useState<"none"|"asc"|"desc">("none");
  const columns = useColumns();

  // ── One parallel fetch of both endpoints ─────────────────────────────────
  async function singleAttempt() {
    const [courseRes, countryRes] = await Promise.all([
      fetch("https://syncsphere-hiv6.onrender.com/assignment/course-data").catch(() => null),
      fetch("https://syncsphere-hiv6.onrender.com/assignment/country-code").catch(() => null),
    ]);
    return { courseRes, countryRes };
  }

  // ── Fetch with up to 3 auto-retries ──────────────────────────────────────
  // API fails ~1/3 of the time by design.
  // 3 attempts drops visible-error probability: 0.33^3 ≈ 4%
  const fetchData = React.useCallback(async () => {
    setLoading(true);
    setError(null);

    let courseRes:  Response | null = null;
    let countryRes: Response | null = null;
    const backoff = [0, 700, 1400];           // ms delay before each attempt

    for (let i = 0; i < backoff.length; i++) {
      if (backoff[i] > 0) {
        await new Promise(r => setTimeout(r, backoff[i]));
      }
      const res = await singleAttempt();
      if (res.countryRes?.ok) countryRes = res.countryRes;   // keep best country result
      if (res.courseRes?.ok)  { courseRes = res.courseRes; break; }  // exit loop on success
      courseRes = res.courseRes;                              // store last status for error msg
    }

    // ── Country code: fail gracefully, keep default "IN" ─────────────────
    if (countryRes?.ok) {
      try {
        const d = await countryRes.json();
        if (d.country_code === "IN" || d.country_code === "US") {
          setCountryCode(d.country_code);
          setCountryFailed(false);
        }
      } catch { setCountryFailed(true); }
    } else {
      setCountryFailed(true);
    }

    // ── Courses: show error only after all 3 attempts fail ────────────────
    if (!courseRes?.ok) {
      setError(`Server returned ${courseRes?.status ?? "no response"} on all 3 attempts.`);
      setCourses([]);
      setLoading(false);
      return;
    }

    try {
      const json = await courseRes.json();
      setCourses(Array.isArray(json) ? json : (json.courses ?? []));
    } catch {
      setError("Server returned malformed JSON.");
      setCourses([]);
    }

    setLoading(false);
  }, []);

  React.useEffect(() => { fetchData(); }, [fetchData]);

  // ── Client-side filter + sort ─────────────────────────────────────────────
  const displayed = React.useMemo<Course[]>(() => {
    const q = search.toLowerCase();
    let r = courses.filter(c =>
      c.courseName.toLowerCase().includes(q)    ||
      c.mainCategory.toLowerCase().includes(q)  ||
      c.shortCourse.toLowerCase().includes(q)
    );
    if (sortOrder !== "none") {
      r = [...r].sort((a, b) => {
        const pa = countryCode === "IN" ? a.pricePaise : a.priceUsdCents;
        const pb = countryCode === "IN" ? b.pricePaise : b.priceUsdCents;
        return sortOrder === "asc" ? pa - pb : pb - pa;
      });
    }
    return r;
  }, [courses, search, sortOrder, countryCode]);

  const FONT = "-apple-system, BlinkMacSystemFont, 'Inter', sans-serif";
  const grid: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: `repeat(${columns}, 1fr)`,
    gap: "18px",
    width: "100%",
  };
  const inputStyle: React.CSSProperties = {
    padding: "11px 16px",
    backgroundColor: "#0A0A18",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "10px",
    color: "#FFFFFF",
    fontSize: "14px",
    outline: "none",
    fontFamily: FONT,
  };

  return (
    <div style={{ width: "100%", fontFamily: FONT }}>

      {/* ── Section header ── */}
      <div style={{ marginBottom: "36px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:"8px", marginBottom:"12px" }}>
          <div style={{ width:6, height:6, borderRadius:"50%", backgroundColor:accentColor, boxShadow:`0 0 8px ${accentColor}` }} />
          <span style={{ fontSize:"11px", fontWeight:700, color:"#A78BFA", textTransform:"uppercase", letterSpacing:"0.12em" }}>
            Live from API
          </span>
        </div>
        <h2 style={{ fontSize:"clamp(26px,3.5vw,42px)", fontWeight:900, color:"#FFFFFF", margin:"0 0 8px 0", letterSpacing:"-0.03em", lineHeight:1.05 }}>
          {sectionTitle}
        </h2>
        <p style={{ fontSize:"15px", color:"rgba(255,255,255,0.35)", margin:0 }}>
          {loading
            ? "Fetching courses…"
            : error
            ? "Request failed — see below."
            : `${courses.length} course${courses.length !== 1 ? "s" : ""} loaded.`}
        </p>

        {countryFailed && !loading && !error && (
          <div style={{ marginTop:"12px", display:"inline-flex", alignItems:"center", gap:"7px", fontSize:"12px", color:"#FBBF24", backgroundColor:"rgba(251,191,36,0.07)", border:"1px solid rgba(251,191,36,0.18)", padding:"6px 12px", borderRadius:"8px" }}>
            ⚠ Region detection failed — showing prices in ₹ (default)
          </div>
        )}
      </div>

      {/* ── Search + sort ── */}
      {!loading && !error && courses.length > 0 && (
        <div style={{ display:"flex", gap:"10px", marginBottom:"28px", flexWrap:"wrap" }}>
          <input
            type="text"
            placeholder="Search courses…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ ...inputStyle, flex:"1 1 200px" }}
          />
          <select
            value={sortOrder}
            onChange={e => setSortOrder(e.target.value as "none"|"asc"|"desc")}
            style={{ ...inputStyle, cursor:"pointer" }}
          >
            <option value="none"  style={{ background:"#0A0A18" }}>Sort by price</option>
            <option value="asc"   style={{ background:"#0A0A18" }}>Price: Low → High</option>
            <option value="desc"  style={{ background:"#0A0A18" }}>Price: High → Low</option>
          </select>
        </div>
      )}

      {/* ── Loading: skeleton grid ── */}
      {loading && (
        <div style={grid}>
          {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      )}

      {/* ── Error state ── */}
      {!loading && error && (
        <div style={{ padding:"64px 24px", textAlign:"center", background:"linear-gradient(135deg,#1C1C30,#1C1C30)", border:"1px solid rgba(239,68,68,0.2)", borderRadius:"18px" }}>
          <div style={{ width:48, height:48, borderRadius:"12px", backgroundColor:"rgba(239,68,68,0.1)", border:"1px solid rgba(239,68,68,0.2)", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 16px auto", fontSize:"22px" }}>⚠</div>
          <p style={{ color:"#FCA5A5", fontSize:"16px", fontWeight:700, margin:"0 0 6px 0" }}>{error}</p>
          <p style={{ color:"rgba(255,255,255,0.3)", fontSize:"13px", margin:"0 0 24px 0" }}>
            This API fails ~1 in 3 requests by design — it already retried 3 times. Try again.
          </p>
          <button
            onClick={fetchData}
            style={{ padding:"12px 28px", background:"linear-gradient(135deg,#7C3AED,#2563EB)", color:"#fff", border:"none", borderRadius:"10px", fontWeight:700, fontSize:"14px", cursor:"pointer", fontFamily:FONT, boxShadow:"0 8px 24px rgba(124,58,237,0.35)" }}
          >
            Retry
          </button>
        </div>
      )}

      {/* ── Empty from API ── */}
      {!loading && !error && courses.length === 0 && (
        <div style={{ padding:"64px 24px", textAlign:"center", background:"#0A0A18", border:"1px solid rgba(255,255,255,0.06)", borderRadius:"18px" }}>
          <p style={{ color:"#FFFFFF", fontSize:"17px", fontWeight:700, margin:"0 0 6px 0" }}>No courses available right now</p>
          <p style={{ color:"rgba(255,255,255,0.3)", fontSize:"13px", margin:"0 0 24px 0" }}>The API returned an empty list.</p>
          <button onClick={fetchData} style={{ padding:"11px 24px", background:"rgba(255,255,255,0.06)", color:"#fff", border:"1px solid rgba(255,255,255,0.1)", borderRadius:"10px", fontWeight:600, fontSize:"13px", cursor:"pointer", fontFamily:FONT }}>
            Check again
          </button>
        </div>
      )}

      {/* ── No search results ── */}
      {!loading && !error && courses.length > 0 && displayed.length === 0 && (
        <div style={{ padding:"48px 24px", textAlign:"center", background:"#0A0A18", border:"1px solid rgba(255,255,255,0.06)", borderRadius:"18px" }}>
          <p style={{ color:"#FFFFFF", fontSize:"16px", fontWeight:700, margin:"0 0 16px 0" }}>Nothing matches "{search}"</p>
          <button onClick={() => setSearch("")} style={{ padding:"10px 22px", background:"rgba(255,255,255,0.06)", color:"#fff", border:"1px solid rgba(255,255,255,0.1)", borderRadius:"10px", fontWeight:600, fontSize:"13px", cursor:"pointer", fontFamily:FONT }}>
            Clear search
          </button>
        </div>
      )}

      {/* ── Working: course grid ── */}
      {!loading && !error && displayed.length > 0 && (
        <div style={grid}>
          {displayed.map((course, i) => (
            <CourseCard
              key={course.courseCode || i}
              course={course}
              countryCode={countryCode}
              accentColor={accentColor}
              onSelect={c => onSelect?.(c, countryCode)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// Framer property controls — runtime require so this works in plain Vite too
try {
  const _req = (typeof require !== "undefined" ? require : null) as any;
  if (_req) {
    const framer = _req("framer");
    framer.addPropertyControls(CourseGrid, {
      sectionTitle: { type: framer.ControlType.String, title: "Section Title", defaultValue: "Featured Programs" },
      accentColor:  { type: framer.ControlType.Color,  title: "Accent Color",  defaultValue: "#7C3AED" },
    });
  }
} catch { /* not in Framer */ }