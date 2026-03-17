import {
  Map,
  Layers,
  LayoutDashboard,
  History,
  Settings,
  LogOut,
} from "lucide-react";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <div className="sidebar-icon" style={{ color: "#06b6d4" }}>
        <Map size={28} />
      </div>

      <div style={{ flex: 1, marginTop: "24px" }}>
        <div className="sidebar-icon active">
          <LayoutDashboard size={24} />
        </div>
        <div className="sidebar-icon">
          <Layers size={24} />
        </div>
        <div className="sidebar-icon">
          <History size={24} />
        </div>
      </div>

      <div>
        <div className="sidebar-icon">
          <Settings size={24} />
        </div>
        <div className="sidebar-icon">
          <LogOut size={24} />
        </div>
      </div>
    </div>
  );
}
