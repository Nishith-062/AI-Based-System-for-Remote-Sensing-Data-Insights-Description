import { useState, useRef, useEffect } from "react";
import { Send, MapPin, Sparkles } from "lucide-react";

export default function QueryInterface({ onQueryTrigger }) {
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "ai",
      text: "I am the remote sensing AI insight engine. Ask me to find features in this region.",
    },
  ]);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setMessages((prev) => [...prev, { role: "user", text: query }]);
    setQuery("");

    // Simulate AI reasoning
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text: "Analyzing Sentinel-2 time series... We detected a 21.4% expansion in urban areas and new flood zones. I have highlighted the change map layer.",
        },
      ]);
      onQueryTrigger();
    }, 1500);
  };

  return (
    <div className="panel-left">
      <div
        className="glass-panel overlay-card"
        style={{ height: "400px", display: "flex", flexDirection: "column" }}
      >
        <div className="overlay-header">
          <h3 style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <Sparkles size={18} color="var(--accent-cyan)" />
            AI Query Interface
          </h3>
        </div>

        <div className="chat-window">
          <div className="chat-messages">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`message ${msg.role === "user" ? "msg-user" : "msg-ai"}`}
              >
                {msg.text}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <form className="chat-input-container" onSubmit={handleSubmit}>
            <input
              type="text"
              className="chat-input"
              placeholder="Ask about this region..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit" className="chat-submit">
              <Send size={16} />
            </button>
          </form>
        </div>
      </div>

      <div className="glass-panel overlay-card" style={{ padding: "16px" }}>
        <h4 style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
          SUGGESTED QUERIES
        </h4>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "8px",
            marginTop: "8px",
          }}
        >
          <button
            className="glass-glassy-btn"
            onClick={() =>
              setQuery("Show urban expansion between 2019 and 2024")
            }
          >
            <MapPin size={14} /> Show urban expansion
          </button>
          <button
            className="glass-glassy-btn"
            onClick={() => setQuery("Where are the highest flood risk zones?")}
          >
            <MapPin size={14} /> Where are the flood risks?
          </button>
        </div>
      </div>
    </div>
  );
}
