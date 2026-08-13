import * as React from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";

export default function ImmersiveHero() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Spring physics for buttery smooth Apple-like tracking
  const mouseX = useSpring(x, { stiffness: 150, damping: 25 });
  const mouseY = useSpring(y, { stiffness: 150, damping: 25 });

  // Transform mouse position into subtle 3D rotations
  const rotateX = useTransform(mouseY, [-300, 300], [5, -5]);
  const rotateY = useTransform(mouseX, [-300, 300], [-5, 5]);

  // Parallax layers for depth
  const backLayerX = useTransform(mouseX, [-300, 300], [-10, 10]);
  const backLayerY = useTransform(mouseY, [-300, 300], [-10, 10]);
  
  const frontLayerX = useTransform(mouseX, [-300, 300], [20, -20]);
  const frontLayerY = useTransform(mouseY, [-300, 300], [20, -20]);

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(event.clientX - centerX);
    y.set(event.clientY - centerY);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  const panelBase: React.CSSProperties = {
    backgroundColor: "white",
    borderRadius: "16px",
    boxShadow: "0px 24px 48px -12px rgba(0,0,0,0.08), 0px 4px 12px rgba(0,0,0,0.03)",
    border: "1px solid rgba(0,0,0,0.04)",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden"
  };

  return (
    <div 
      style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", perspective: "1200px" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        style={{
          width: "100%",
          maxWidth: "500px",
          aspectRatio: "4/3",
          position: "relative",
          rotateX,
          rotateY,
          transformStyle: "preserve-3d"
        }}
      >
        {/* Main Dashboard Panel (Center) */}
        <motion.div
          style={{
            ...panelBase,
            position: "absolute",
            inset: 0,
            transform: "translateZ(0px)",
            padding: "24px"
          }}
        >
          <div style={{ width: "40%", height: "8px", backgroundColor: "#F3F4F6", borderRadius: "4px", marginBottom: "24px" }} />
          <div style={{ width: "100%", flex: 1, backgroundColor: "#F9FAFB", borderRadius: "8px", border: "1px dashed #E5E7EB" }} />
        </motion.div>

        {/* Course Progress Card (Floating Back Right) */}
        <motion.div
          style={{
            ...panelBase,
            position: "absolute",
            top: "-10%",
            right: "-15%",
            width: "220px",
            height: "140px",
            padding: "16px",
            x: backLayerX,
            y: backLayerY,
            transform: "translateZ(-40px)" 
          }}
        >
          <h4 style={{ margin: "0 0 16px 0", fontSize: "12px", color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.05em" }}>Course Progress</h4>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ width: "48px", height: "48px", borderRadius: "50%", border: "4px solid #F3F4F6", borderTopColor: "#5338F5", transform: "rotate(45deg)" }} />
            <div>
              <div style={{ fontSize: "24px", fontWeight: "700", color: "#111", lineHeight: "1" }}>68%</div>
              <div style={{ fontSize: "12px", color: "#6B7280" }}>Completed</div>
            </div>
          </div>
        </motion.div>

        {/* Current Module Card (Floating Front Left) */}
        <motion.div
          style={{
            ...panelBase,
            position: "absolute",
            bottom: "-15%",
            left: "-10%",
            width: "260px",
            padding: "16px",
            x: frontLayerX,
            y: frontLayerY,
            transform: "translateZ(80px)" 
          }}
        >
          <div style={{ display: "flex", gap: "12px", alignItems: "center", marginBottom: "12px" }}>
            <div style={{ width: "32px", height: "32px", borderRadius: "6px", backgroundColor: "#5338F5", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M5 12l5 5L20 7"/></svg>
            </div>
            <div>
              <div style={{ fontSize: "14px", fontWeight: "600", color: "#111" }}>Next: React Architecture</div>
              <div style={{ fontSize: "12px", color: "#6B7280" }}>Module 04</div>
            </div>
          </div>
          <div style={{ width: "100%", height: "4px", backgroundColor: "#F3F4F6", borderRadius: "2px" }}>
            <div style={{ width: "30%", height: "100%", backgroundColor: "#5338F5", borderRadius: "2px" }} />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}