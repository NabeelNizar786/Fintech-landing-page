export default function Background({ children }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        position: "relative",
        background: "#07091A",
        overflow: "hidden",
      }}
    >
      {/* Right-side blue radial glow */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          right: "-5%",
          transform: "translateY(-50%)",
          width: "55vw",
          height: "70vh",
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse at center, rgba(25, 65, 160, 0.55) 0%, rgba(15, 40, 110, 0.3) 45%, transparent 75%)",
          pointerEvents: "none",
        }}
      />

      {/* Subtle top-left dark vignette */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "45%",
          height: "60%",
          background:
            "radial-gradient(ellipse at top left, rgba(5, 8, 30, 0.6) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Page content */}
      <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
    </div>
  );
}
