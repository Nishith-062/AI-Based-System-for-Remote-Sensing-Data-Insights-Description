import {
  Settings as SettingsIcon,
  Cpu,
  Globe,
  Key,
  Shield,
} from "lucide-react";

export default function Settings() {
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
          <SettingsIcon size={28} color="var(--text-primary)" />
          System Settings
        </h1>
        <p style={{ color: "var(--text-secondary)" }}>
          Configure AI models, API keys, and pipeline rules.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(300px, 1fr) 2fr",
          gap: "24px",
        }}
      >
        {/* Navigation/Tabs panel */}
        <div className="glass-panel" style={{ padding: "16px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <button
              className="glass-glassy-btn active"
              style={{ justifyContent: "flex-start" }}
            >
              <Cpu size={18} /> Machine Learning Models
            </button>
            <button
              className="glass-glassy-btn"
              style={{
                justifyContent: "flex-start",
                background: "transparent",
                border: "none",
              }}
            >
              <Globe size={18} /> API Connections
            </button>
            <button
              className="glass-glassy-btn"
              style={{
                justifyContent: "flex-start",
                background: "transparent",
                border: "none",
              }}
            >
              <Key size={18} /> Earth Engine Config
            </button>
            <button
              className="glass-glassy-btn"
              style={{
                justifyContent: "flex-start",
                background: "transparent",
                border: "none",
              }}
            >
              <Shield size={18} /> Security & Access
            </button>
          </div>
        </div>

        {/* Content panel */}
        <div
          className="glass-panel"
          style={{
            padding: "32px",
            display: "flex",
            flexDirection: "column",
            gap: "32px",
          }}
        >
          <section>
            <h3>Default Inference Model</h3>
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "0.9rem",
                marginBottom: "16px",
              }}
            >
              Select the primary model used for land feature segmentation. Large
              models provide better accuracy but require more VRAM.
            </p>

            <div style={{ display: "flex", gap: "16px" }}>
              <select
                style={{
                  background: "rgba(0,0,0,0.3)",
                  border: "1px solid var(--panel-border)",
                  color: "white",
                  padding: "12px",
                  borderRadius: "8px",
                  flex: 1,
                  fontFamily: "var(--font-family)",
                }}
              >
                <option>SegFormer (Optimized for speed)</option>
                <option>U-Net (Standard precision)</option>
                <option>DeepLabV3+ (High precision)</option>
                <option>Segment Anything Model (Experimental)</option>
              </select>
            </div>
          </section>

          <section>
            <h3>LLM Reasoning Engine</h3>
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "0.9rem",
                marginBottom: "16px",
              }}
            >
              Choose the language model used to parse user queries and generate
              human-readable insights.
            </p>

            <div
              className="layer-row"
              style={{
                padding: "16px 0",
                borderTop: "1px solid rgba(255,255,255,0.05)",
              }}
            >
              <div>
                <div style={{ fontWeight: "500" }}>Enable Auto-Reasoning</div>
                <div
                  style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}
                >
                  Automatically generate insights after feature detection
                </div>
              </div>
              <label className="switch">
                <input type="checkbox" defaultChecked />
                <span className="slider"></span>
              </label>
            </div>
          </section>

          <div
            style={{
              marginTop: "auto",
              display: "flex",
              justifyContent: "flex-end",
              paddingTop: "16px",
              borderTop: "1px solid rgba(255,255,255,0.05)",
            }}
          >
            <button
              className="glass-glassy-btn"
              style={{
                background: "var(--accent-emerald)",
                color: "white",
                border: "none",
              }}
            >
              Save Configuration
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
