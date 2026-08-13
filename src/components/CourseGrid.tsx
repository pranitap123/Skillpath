import * as React from "react";
import CourseCard from "./CourseCard";

export default function CourseGrid() {
  const courses = [
    { title: "How To YouTube", category: "Content Creation", price: "₹1,999.00", desc: "From concept to creation, learn how to build, grow, and monetize a YouTube channel." },
    { title: "Instagram Growth Lab", category: "Social Media", price: "₹1,499.00", desc: "Master Reels, carousels, and community building with a repeatable framework." },
    { title: "Podcast Launchpad", category: "Audio", price: "₹1,799.00", desc: "Plan, record, edit, and publish a podcast from scratch with guest workflows." },
    { title: "Freelance Client OS", category: "Business", price: "₹999.00", desc: "Win better clients, scope projects clearly, and run deliveries without chaos." },
    { title: "Notion Second Brain", category: "Productivity", price: "₹799.00", desc: "Build a personal knowledge system in Notion for notes, projects, and weekly reviews." },
    { title: "Email Marketing Craft", category: "Marketing", price: "₹1,299.00", desc: "Write welcome sequences, launch emails, and nurture flows that convert." }
  ];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "32px", width: "100%" }}>
      {courses.map((course, index) => (
        <CourseCard key={index} course={course} />
      ))}
    </div>
  );
}