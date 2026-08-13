import * as React from "react";
import { useState, useEffect, useCallback } from "react";
import CourseCard from "./CourseCard";

// Exact API Data Schema
export interface ApiCourse {
  courseName: string;
  courseCode: string;
  description: string;
  mainCategory: string;
  shortCourse: string;
  courseType: string;
  pricePaise: number;
  priceUsdCents: number;
  mangoId: string;
  refundable: boolean;
}

type CountryCode = "IN" | "US";

interface FetchState {
  courses: ApiCourse[];
  countryCode: CountryCode;
  loading: boolean;
  error: string | null;
}

export default function CourseGrid() {
  const [state, setState] = useState<FetchState>({
    courses: [],
    countryCode: "IN",
    loading: true,
    error: null,
  });

  const fetchData = useCallback(async () => {
    setState((prev) => ({ ...prev, loading: true, error: null }));

    const [courseResult, countryResult] = await Promise.allSettled([
      fetch("https://syncsphere-hiv6.onrender.com/assignment/course-data").then((res) => {
        if (!res.ok) throw new Error(`Course fetch failed (${res.status})`);
        return res.json() as Promise<ApiCourse[]>;
      }),
      fetch("https://syncsphere-hiv6.onrender.com/assignment/country-code").then((res) => {
        if (!res.ok) throw new Error(`Country fetch failed (${res.status})`);
        return res.json() as Promise<{ country_code: CountryCode }>;
      }),
    ]);

    // Hard fail if courses fail
    if (courseResult.status === "rejected") {
      setState((prev) => ({
        ...prev,
        loading: false,
        error: courseResult.reason?.message ?? "Unable to load course data.",
      }));
      return;
    }

    // Silent fail if country fails: default to "IN"
    const countryCode: CountryCode =
      countryResult.status === "fulfilled"
        ? countryResult.value.country_code
        : "IN";

    setState({
      courses: courseResult.value,
      countryCode,
      loading: false,
      error: null,
    });
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // CSS Grid for 1 col (mobile), 2 cols (tablet), 3 cols (desktop)
  const gridStyle: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "24px",
    maxWidth: "1100px",
    margin: "0 auto",
    padding: "16px",
    fontFamily: "system-ui, -apple-system, sans-serif",
  };

  // 1. Loading State (Skeleton Loaders)
  if (state.loading) {
    return (
      <div style={gridStyle}>
        {[1, 2, 3, 4, 5, 6].map((idx) => (
          <div
            key={idx}
            style={{
              height: "260px",
              backgroundColor: "#F3F4F6",
              borderRadius: "12px",
              animation: "pulse 1.5s infinite ease-in-out",
            }}
          />
        ))}
      </div>
    );
  }

  // 2. Error State (With Retry Button)
  if (state.error) {
    return (
      <div
        style={{
          textAlign: "center",
          padding: "48px 24px",
          backgroundColor: "#FEF2F2",
          border: "1px solid #FCA5A5",
          borderRadius: "12px",
          maxWidth: "500px",
          margin: "32px auto",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <h3 style={{ color: "#991B1B", margin: "0 0 8px 0" }}>Failed to Load Courses</h3>
        <p style={{ color: "#B91C1C", margin: "0 0 16px 0", fontSize: "0.875rem" }}>{state.error}</p>
        <button
          onClick={fetchData}
          style={{
            backgroundColor: "#DC2626",
            color: "#FFFFFF",
            border: "none",
            padding: "8px 16px",
            borderRadius: "6px",
            fontWeight: "600",
            cursor: "pointer",
          }}
        >
          Try Again
        </button>
      </div>
    );
  }

  // 3. Empty State
  if (state.courses.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "48px", color: "#6B7280" }}>
        <h3>No courses available right now.</h3>
      </div>
    );
  }

  // 4. Success State
  return (
    <div style={gridStyle}>
      {state.courses.map((course) => {
        const isINR = state.countryCode === "IN";
        const priceAmount = isINR ? course.pricePaise : course.priceUsdCents;
        const currency = isINR ? "INR" : "USD";

        return (
          <CourseCard
            key={course.mangoId || course.courseCode}
            title={course.courseName}
            instructor={course.mainCategory}
            description={course.description}
            priceAmount={priceAmount}
            currency={currency}
            refundable={course.refundable}
          />
        );
      })}
    </div>
  );
}