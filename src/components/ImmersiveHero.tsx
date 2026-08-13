import * as React from "react";

export default function ImmersiveHero() {
  const ref = React.useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = React.useState({ x: 0, y: 0 });
  const [hovered, setHovered] = React.useState(false);
  const [floatY, setFloatY] = React.useState(0);
  const [pulse, setPulse] = React.useState(1);
  const [progress, setProgress] = React.useState(0);

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const el = ref.current; if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const y = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    setTilt({ x: y * -10, y: x * 10 });
  }

  React.useEffect(() => {
    let frame: number;
    const start = performance.now();
    const tick = (now: number) => {
      setFloatY(Math.sin((now - start) / 1100) * 6);
      setProgress(((now - start) / 30000) % 1);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  React.useEffect(() => {
    const id = setInterval(() => setPulse(p => p === 1 ? 0.3 : 1), 900);
    return () => clearInterval(id);
  }, []);

  // Fake "course loading" progress bar to show in the card
  const progressPct = Math.min(Math.abs(Math.sin(progress * Math.PI * 2)) * 100, 100);

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => { setTilt({ x: 0, y: 0 }); setHovered(false); }}
      style={{ width: "100%", height: "100%", perspective: "1200px", cursor: "pointer" }}
    >
      <div style={{
        width: "100%", height: "100%",
        borderRadius: "22px",
        transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateY(${hovered ? -8 : 0}px)`,
        transition: hovered
          ? "transform 0.1s ease, box-shadow 0.4s ease"
          : "transform 0.6s cubic-bezier(0.16,1,0.3,1), box-shadow 0.4s ease",
        boxShadow: hovered
          ? "0 50px 100px -20px rgba(124,58,237,0.6), 0 0 0 1px rgba(124,58,237,0.3)"
          : "0 30px 60px -15px rgba(124,58,237,0.35), 0 0 0 1px rgba(255,255,255,0.07)",
        position: "relative",
        overflow: "hidden",
        background: "linear-gradient(145deg, #0F0A1E 0%, #150E2B 40%, #1A1040 100%)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "26px",
      }}>
        {/* Gradient mesh orbs inside card */}
        <div style={{ position: "absolute", width: 220, height: 220, borderRadius: "50%", background: "rgba(124,58,237,0.3)", filter: "blur(60px)", top: -60, left: -60, pointerEvents: "none" }} />
        <div style={{ position: "absolute", width: 180, height: 180, borderRadius: "50%", background: "rgba(6,182,212,0.2)", filter: "blur(50px)", bottom: -40, right: -40, pointerEvents: "none" }} />
        <div style={{ position: "absolute", width: 140, height: 140, borderRadius: "50%", background: "rgba(37,99,235,0.25)", filter: "blur(40px)", top: "40%", left: "40%", pointerEvents: "none" }} />

        {/* Title bar */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", zIndex: 2 }}>
          <div style={{ display: "flex", gap: "6px" }}>
            {["#EF4444","#F59E0B","#22C55E"].map(c => <div key={c} style={{ width: 9, height: 9, borderRadius: "50%", backgroundColor: c }} />)}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "10px", color: "rgba(255,255,255,0.5)", background: "rgba(255,255,255,0.06)", padding: "4px 11px", borderRadius: "20px", border: "1px solid rgba(255,255,255,0.07)" }}>
            <div style={{ width: 5, height: 5, borderRadius: "50%", backgroundColor: "#22C55E", opacity: pulse, transition: "opacity 0.4s ease" }} />
            Live Preview
          </div>
        </div>

        {/* Centre content */}
        <div style={{ textAlign: "center", zIndex: 2, margin: "auto 0" }}>
          <div style={{
            width: 64, height: 64,
            background: "linear-gradient(135deg, #7C3AED 0%, #2563EB 50%, #06B6D4 100%)",
            borderRadius: "18px",
            margin: "0 auto 14px auto",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "28px",
            boxShadow: "0 16px 40px rgba(124,58,237,0.5)",
            transform: `translateY(${floatY}px)`,
            transition: "transform 0.06s linear",
          }}>⚡</div>

          <div style={{ fontSize: "20px", fontWeight: 800, color: "#FFFFFF", marginBottom: "6px", letterSpacing: "-0.02em" }}>
            Immersive Learning Engine
          </div>
          <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.45)", maxWidth: "240px", margin: "0 auto", lineHeight: 1.55 }}>
            Move cursor for live 3D perspective
          </div>

          {/* Fake progress bar */}
          <div style={{ marginTop: "16px", maxWidth: "200px", margin: "16px auto 0" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px" }}>
              <span style={{ fontSize: "10px", color: "rgba(255,255,255,0.35)", fontWeight: 600 }}>Course progress</span>
              <span style={{ fontSize: "10px", color: "#A78BFA", fontWeight: 700 }}>{Math.round(progressPct)}%</span>
            </div>
            <div style={{ height: 4, backgroundColor: "rgba(255,255,255,0.08)", borderRadius: "2px", overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${progressPct}%`, background: "linear-gradient(90deg, #7C3AED, #06B6D4)", borderRadius: "2px", transition: "width 0.1s linear" }} />
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "rgba(255,255,255,0.04)", padding: "11px 16px", borderRadius: "12px", zIndex: 2, border: "1px solid rgba(255,255,255,0.07)" }}>
          <div>
            <div style={{ fontSize: "9px", color: "rgba(255,255,255,0.38)", textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: "2px" }}>Active Students</div>
            <div style={{ fontSize: "15px", fontWeight: 800, color: "#FFFFFF" }}>14,820+</div>
          </div>
          <div style={{ width: 1, height: 24, backgroundColor: "rgba(255,255,255,0.08)" }} />
          <div>
            <div style={{ fontSize: "9px", color: "rgba(255,255,255,0.38)", textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: "2px" }}>Completion Rate</div>
            <div style={{ fontSize: "15px", fontWeight: 800, color: "#4ADE80" }}>94.2%</div>
          </div>
        </div>
      </div>
    </div>
  );
}