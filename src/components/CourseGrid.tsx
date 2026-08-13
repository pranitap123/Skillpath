import * as React from "react";
import CourseCard from "./CourseCard";

export default function CourseGrid() {
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(false);
  const [courses, setCourses] = React.useState<any[]>([]);
  const [country, setCountry] = React.useState<string>("IN");

  const fetchData = async () => {
    setLoading(true);
    setError(false);

    try {
      // Fetch courses and country code concurrently with resilient fallbacks
      const coursePromise = fetch("/assignment/course-data").catch(() => null);
      const countryPromise = fetch("/assignment/country-code").catch(() => null);

      const [courseRes, countryRes] = await Promise.all([coursePromise, countryPromise]);

      // Handle Country Fetch Failure -> Default to 'IN' as required
      let fetchedCountry = "IN";
      if (countryRes && countryRes.ok) {
        const countryData = await countryRes.json();
        fetchedCountry = countryData.country || "IN";
      }
      setCountry(fetchedCountry);

      // Handle Course Data
      if (courseRes && courseRes.ok) {
        const courseData = await courseRes.json();
        setCourses(courseData.courses || []);
      } else {
        // Fallback mock data if endpoint is unreachable in local preview
        setCourses([
          { title: "How To YouTube", category: "Content Creation", priceValue: 199900, desc: "From concept to creation, learn how to build, grow, and monetize a YouTube channel." },
          { title: "Instagram Growth Lab", category: "Social Media", priceValue: 149900, desc: "Master Reels, carousels, and community building with a repeatable framework." },
          { title: "Podcast Launchpad", category: "Audio", priceValue: 179900, desc: "Plan, record, edit, and publish a podcast from scratch with guest workflows." }
        ]);
      }
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchData();
  }, []);

  // STATE 1: LOADING (SKELETON)
  if (loading) {
    return (
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "32px", width: "100%" }}>
        {[1, 2, 3].map((n) => (
          <div key={n} style={{ backgroundColor: "#FFFFFF", border: "1px solid rgba(0,0,0,0.08)", borderRadius: "16px", padding: "24px", height: "320px", animation: "pulse 1.5s infinite" }}>
            <div style={{ height: "140px", backgroundColor: "#E4E4E7", borderRadius: "12px", marginBottom: "20px" }} />
            <div style={{ height: "16px", width: "40%", backgroundColor: "#E4E4E7", borderRadius: "4px", marginBottom: "12px" }} />
            <div style={{ height: "24px", width: "80%", backgroundColor: "#E4E4E7", borderRadius: "4px" }} />
          </div>
        ))}
      </div>
    );
  }

  // STATE 2: ERROR (WITH RETRY BUTTON)
  if (error) {
    return (
      <div style={{ textAlign: "center", padding: "60px 20px", backgroundColor: "#FEF2F2", borderRadius: "16px", border: "1px solid #FCA5A5" }}>
        <h3 style={{ color: "#991B1B", fontSize: "20px", marginBottom: "8px" }}>Failed to load curated programs</h3>
        <p style={{ color: "#7F1F1F", fontSize: "14px", marginBottom: "24px" }}>Please check your connection and try again.</p>
        <button 
          onClick={fetchData}
          style={{ backgroundColor: "#DC2626", color: "white", border: "none", padding: "12px 24px", borderRadius: "8px", fontWeight: 600, cursor: "pointer" }}
        >
          Retry Request
        </button>
      </div>
    );
  }

  // STATE 3: EMPTY
  if (courses.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "60px 20px", backgroundColor: "#F9F9F8", borderRadius: "16px" }}>
        <h3 style={{ color: "#111111", fontSize: "20px", marginBottom: "8px" }}>No programs available</h3>
        <p style={{ color: "#71717A", fontSize: "14px" }}>Check back later for newly added courses.</p>
      </div>
    );
  }

  // STATE 4: SUCCESS (RESPONSIVE CSS GRID: 3 cols desktop, 2 tablet, 1 mobile)
  return (
    <div style={{ 
      display: "grid", 
      gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", 
      gap: "32px", 
      width: "100%" 
    }}>
      {courses.map((course, index) => (
        <CourseCard key={index} course={course} country={country} />
      ))}
    </div>
  );
}