import { Clock, Activity, ArrowRight, Camera } from "lucide-react";

export default function AnalysisHistory() {
  const runs = [
    {
      name: "Hyderabad Urban Expansion",
      type: "Change Detection",
      model: "SegFormer-v2",
      time: "2 mins ago",
      accuracy: "94.2%",
    },
    {
      name: "Kerala Flood Assessment",
      type: "Water Indexing",
      model: "NDWI Processor",
      time: "5 hours ago",
      accuracy: "89.1%",
    },
    {
      name: "Amazon Deforestation",
      type: "Classification",
      model: "U-Net",
      time: "Yesterday",
      accuracy: "91.8%",
    },
  ];

  return (
    <div
      className="main-content"
      style={{
        padding: "32px",
        display: "flex",
        flexDirection: "column",
        gap: "24px",
        overflowY: "auto",
      }}
    >
      <div>
        <h1 style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <Clock size={28} color="var(--accent-purple)" />
          Analysis History
        </h1>
        <p style={{ color: "var(--text-secondary)" }}>
          Review past model inferences and generated reports.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "20px",
        }}
      >
        {runs.map((run, i) => (
          <div
            key={i}
            className="glass-panel"
            style={{
              padding: "24px",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                right: 0,
                width: "100px",
                height: "100px",
                background:
                  "radial-gradient(circle, var(--accent-purple) 0%, transparent 70%)",
                opacity: 0.1,
                filter: "blur(20px)",
                transform: "translate(30%, -30%)",
              }}
            />

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
              }}
            >
              <div>
                <h3 style={{ margin: 0 }}>{run.name}</h3>
                <span
                  style={{
                    fontSize: "0.85rem",
                    color: "var(--text-secondary)",
                  }}
                >
                  {run.time}
                </span>
              </div>
              <Activity size={20} color="var(--accent-cyan)" />
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                marginTop: "8px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "0.9rem",
                }}
              >
                <span style={{ color: "var(--text-secondary)" }}>
                  Analysis Type:
                </span>
                <span>{run.type}</span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "0.9rem",
                }}
              >
                <span style={{ color: "var(--text-secondary)" }}>
                  Model Used:
                </span>
                <span style={{ color: "var(--accent-cyan)" }}>{run.model}</span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "0.9rem",
                }}
              >
                <span style={{ color: "var(--text-secondary)" }}>
                  Confidence:
                </span>
                <span style={{ color: "var(--accent-emerald)" }}>
                  {run.accuracy}
                </span>
              </div>
            </div>

            <button
              className="glass-glassy-btn"
              style={{ marginTop: "auto", justifyContent: "center" }}
            >
              <Camera size={16} /> View Results <ArrowRight size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
