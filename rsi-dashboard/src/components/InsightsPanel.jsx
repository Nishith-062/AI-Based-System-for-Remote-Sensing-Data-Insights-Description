import { TrendingUp, TrendingDown, Building, Trees, Waves } from "lucide-react";

export default function InsightsPanel({ showChangeLayer, toggleChangeLayer }) {
  return (
    <div className="panel-right">
      <div className="glass-panel overlay-card">
        <div className="overlay-header">
          <h2>Time-Series Analysis</h2>
          <span className="badge pulse">Live Model</span>
        </div>

        <p
          style={{
            color: "var(--text-secondary)",
            fontSize: "0.9rem",
            marginBottom: "8px",
          }}
        >
          Comparing Sentinel-2 imagery (2019 vs 2024)
        </p>

        <div className="metrics-grid">
          <div className="metric-card">
            <div className="metric-label">Urban Growth</div>
            <div className="metric-value">
              <Building size={20} color="var(--accent-purple)" />
              +21.4%
            </div>
            <div className="metric-trend up">
              <TrendingUp size={14} /> 143 New Bldgs
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-label">Vegetation</div>
            <div className="metric-value">
              <Trees size={20} color="var(--accent-emerald)" />
              -12.8%
            </div>
            <div className="metric-trend down">
              <TrendingDown size={14} /> Deforestation
            </div>
          </div>

          <div className="metric-card" style={{ gridColumn: "span 2" }}>
            <div className="metric-label">Water Body Expansion</div>
            <div className="metric-value">
              <Waves size={20} color="var(--accent-cyan)" />
              +3.2%
            </div>
            <div className="metric-trend up">
              <TrendingUp size={14} /> Flood Risk Area
            </div>
          </div>
        </div>
      </div>

      <div className="glass-panel overlay-card">
        <h3>Feature Layers</h3>

        <div className="layer-row">
          <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "50%",
                background: "#ef4444",
              }}
            />
            New Buildings (t2 - t1)
          </span>
          <label className="switch">
            <input
              type="checkbox"
              checked={showChangeLayer}
              onChange={toggleChangeLayer}
            />
            <span className="slider"></span>
          </label>
        </div>

        <div className="layer-row">
          <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "50%",
                background: "#06b6d4",
              }}
            />
            Water Body (Flood Zone)
          </span>
          <label className="switch">
            <input
              type="checkbox"
              checked={showChangeLayer}
              onChange={toggleChangeLayer}
            />
            <span className="slider"></span>
          </label>
        </div>

        <div className="layer-row">
          <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "50%",
                background: "#10b981",
              }}
            />
            Vegetation Loss
          </span>
          <label className="switch">
            <input type="checkbox" />
            <span className="slider"></span>
          </label>
        </div>
      </div>
    </div>
  );
}
