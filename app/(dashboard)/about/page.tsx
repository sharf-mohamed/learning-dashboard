const aboutCards = [
  {
    title: "Hands-on Learning",
    description:
      "Work through focused lessons, practical challenges, and guided projects designed to build real confidence.",
  },
  {
    title: "Track Your Growth",
    description:
      "Follow your weekly progress, completed courses, and learning streaks from one clean dashboard experience.",
  },
  {
    title: "Stay In The Loop",
    description:
      "Get updates for new materials, assignment activity, and important reminders without leaving your workspace.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <h1 style={{ marginBottom: "10px" }}>About</h1>
      <p style={{ marginBottom: "28px", color: "#555", maxWidth: "720px" }}>
        This learning platform helps students stay organized, build momentum,
        and keep everything from progress tracking to notifications in one
        place.
      </p>

      <section
        style={{
          background: "white",
          padding: "24px",
          borderRadius: "16px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
          marginBottom: "24px",
        }}
      >
        <h2 style={{ marginTop: 0, marginBottom: "12px" }}>
          What this dashboard offers
        </h2>
        <p style={{ margin: 0, color: "#666", lineHeight: 1.6 }}>
          The dashboard is built to make learning feel clear and manageable. It
          brings together progress snapshots, profile details, and course
          updates so users can focus more on learning and less on searching for
          information.
        </p>
      </section>

      <section>
        <h2 style={{ marginBottom: "16px" }}>Core Features</h2>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "20px",
          }}
        >
          {aboutCards.map((card) => (
            <div
              key={card.title}
              style={{
                flex: "1 1 220px",
                background: "white",
                padding: "22px",
                borderRadius: "14px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                border: "1px solid #e5e7eb",
              }}
            >
              <h3 style={{ marginTop: 0, marginBottom: "10px" }}>
                {card.title}
              </h3>
              <p style={{ margin: 0, color: "#666", lineHeight: 1.6 }}>
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
