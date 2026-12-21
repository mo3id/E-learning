export default function DemoBanner() {
  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 1080,
        background: "#111827",
        color: "#f9fafb",
        fontSize: "0.85rem",
        lineHeight: 1.4,
        padding: "0.5rem 1rem",
        textAlign: "center",
      }}
    >
      Demo build running on sample data. Nothing you enter is saved, and no real
      accounts, emails, orders or payments are created. Sign in with the sample
      student account shown on the login page.
    </div>
  );
}
