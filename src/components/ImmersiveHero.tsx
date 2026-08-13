import * as React from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";

export default function ImmersiveHero() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-200, 200], [15, -15]);
  const rotateY = useTransform(x, [-200, 200], [-15, 15]);

  function handleMouse(event: React.PointerEvent<HTMLDivElement>) {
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

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", perspective: "1200px" }}>
      <motion.div
        onPointerMove={handleMouse}
        onPointerLeave={handleMouseLeave}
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
          boxShadow: "0 30px 60px -15px rgba(15, 23, 42, 0.4)",
          rotateX,
          rotateY,
          cursor: "pointer",
          border: "1px solid rgba(255, 255, 255, 0.1)",
        }}
        transition={{ type: "spring", stiffness: 250, damping: 25 }}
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
          <motion.div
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
            }}
            animate={{ y: [0, -5, 0] }}
            transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
          >
            ⚡
          </motion.div>
          <div style={{ fontSize: "22px", fontWeight: 700, color: "#FFFFFF", marginBottom: "4px", letterSpacing: "-0.02em" }}>
            Immersive Learning Engine
          </div>
          <div style={{ fontSize: "13px", color: "rgba(255, 255, 255, 0.7)", maxWidth: "300px", margin: "0 auto" }}>
            Hover and move your cursor across this container to explore live 3D depth perspective.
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
      </motion.div>
    </div>
  );
}