import { Database, Upload, FileText, CheckCircle2 } from "lucide-react";

export default function DataHub() {
  const datasets = [
    {
      title: "Sentinel-2 L2A",
      area: "Hyderabad, IN",
      date: "Oct 2024",
      status: "Ready",
    },
    {
      title: "Landsat 9",
      area: "Mumbai, IN",
      date: "Sep 2024",
      status: "Processing...",
    },
    { title: "MODIS Fire", area: "Global", date: "Live", status: "Ready" },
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
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <h1 style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <Database size={28} color="var(--accent-emerald)" />
            Data Hub
          </h1>
          <p style={{ color: "var(--text-secondary)" }}>
            Manage your satellite imagery sources and shapefiles.
          </p>
        </div>

        <button
          className="glass-glassy-btn"
          style={{ background: "var(--accent-cyan)" }}
        >
          <Upload size={18} /> Import Data
        </button>
      </div>

      <div className="glass-panel" style={{ padding: "24px" }}>
        <h3>Available Datasets</h3>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            marginTop: "16px",
          }}
        >
          {datasets.map((data, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "16px",
                borderRadius: "8px",
                background: "rgba(255, 255, 255, 0.03)",
                border: "1px solid rgba(255, 255, 255, 0.05)",
              }}
            >
              <div
                style={{ display: "flex", alignItems: "center", gap: "16px" }}
              >
                <FileText size={24} color="var(--text-secondary)" />
                <div>
                  <div style={{ fontWeight: "600" }}>{data.title}</div>
                  <div
                    style={{
                      fontSize: "0.85rem",
                      color: "var(--text-secondary)",
                    }}
                  >
                    Region: {data.area}
                  </div>
                </div>
              </div>

              <div
                style={{ display: "flex", alignItems: "center", gap: "24px" }}
              >
                <div
                  style={{ fontSize: "0.9rem", color: "var(--text-secondary)" }}
                >
                  {data.date}
                </div>
                <div
                  className={`badge ${data.status === "Ready" ? "" : "pulse"}`}
                  style={{
                    color:
                      data.status === "Ready"
                        ? "var(--accent-emerald)"
                        : "var(--accent-cyan)",
                    background:
                      data.status === "Ready"
                        ? "rgba(16, 185, 129, 0.15)"
                        : "rgba(6, 182, 212, 0.15)",
                  }}
                >
                  {data.status === "Ready" && <CheckCircle2 size={12} />}
                  {data.status}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
