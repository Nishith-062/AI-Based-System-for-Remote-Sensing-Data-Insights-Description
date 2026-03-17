import { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";
import {
  Map,
  Layers,
  LayoutDashboard,
  History,
  Settings as SettingsIcon,
  LogOut,
  Database,
} from "lucide-react";
import "./index.css";

// Components
import MapArea from "./components/MapArea";
import InsightsPanel from "./components/InsightsPanel";
import QueryInterface from "./components/QueryInterface";
import DataHub from "./components/DataHub";
import AnalysisHistory from "./components/AnalysisHistory";
import Settings from "./components/Settings";

function DashboardHome({
  showChangeLayer,
  setShowChangeLayer,
  toggleChangeLayer,
}) {
  const handleQueryTrigger = () => {
    setShowChangeLayer(true);
  };

  return (
    <div style={{ flex: 1, position: "relative", display: "flex" }}>
      <MapArea showChangeLayer={showChangeLayer} />

      <div className="panels-overlay">
        <QueryInterface onQueryTrigger={handleQueryTrigger} />

        <InsightsPanel
          showChangeLayer={showChangeLayer}
          toggleChangeLayer={toggleChangeLayer}
        />
      </div>
    </div>
  );
}

function Sidebar() {
  const location = useLocation();
  const path = location.pathname;

  return (
    <div className="sidebar">
      <div
        className="sidebar-icon"
        style={{ color: "#06b6d4", marginBottom: "32px" }}
      >
        <Map size={32} />
      </div>

      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          gap: "8px",
        }}
      >
        <Link to="/">
          <div className={`sidebar-icon ${path === "/" ? "active" : ""}`}>
            <LayoutDashboard size={24} />
          </div>
        </Link>
        <Link to="/data">
          <div className={`sidebar-icon ${path === "/data" ? "active" : ""}`}>
            <Database size={24} />
          </div>
        </Link>
        <Link to="/history">
          <div
            className={`sidebar-icon ${path === "/history" ? "active" : ""}`}
          >
            <History size={24} />
          </div>
        </Link>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <Link to="/settings">
          <div
            className={`sidebar-icon ${path === "/settings" ? "active" : ""}`}
          >
            <SettingsIcon size={24} />
          </div>
        </Link>
        <div className="sidebar-icon">
          <LogOut size={24} />
        </div>
      </div>
    </div>
  );
}

function App() {
  const [showChangeLayer, setShowChangeLayer] = useState(false);

  const toggleChangeLayer = () => {
    setShowChangeLayer(!showChangeLayer);
  };

  return (
    <Router>
      <div className="dashboard-container">
        <Sidebar />

        <main
          className="main-content"
          style={{ display: "flex", flex: 1, overflow: "hidden" }}
        >
          <Routes>
            <Route
              path="/"
              element={
                <DashboardHome
                  showChangeLayer={showChangeLayer}
                  setShowChangeLayer={setShowChangeLayer}
                  toggleChangeLayer={toggleChangeLayer}
                />
              }
            />
            <Route path="/data" element={<DataHub />} />
            <Route path="/history" element={<AnalysisHistory />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
