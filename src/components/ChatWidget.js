import React, { useState } from "react";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input) return;

    const userMsg = input;
    setMessages([...messages, { sender: "user", text: userMsg }]);
    setInput("");

    try {
      const res = await fetch("http://localhost:8000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg })
      });

      if (!res.ok) throw new Error("Server error");

      const data = await res.json();
      setMessages(prev => [...prev, { sender: "bot", text: data.reply }]);
    } catch (err) {
      setMessages(prev => [...prev, { sender: "bot", text: "⚠️ Something went wrong!" }]);
      console.error(err);
    }
  };

  return (
    <div style={{ position: "fixed", bottom: 20, right: 20 }}>
      <button onClick={() => setOpen(!open)} style={{ padding: 10, borderRadius: "50%" }}>
        💬
      </button>
      {open && (
        <div style={{
          width: 300,
          height: 400,
          background: "white",
          borderRadius: 10,
          padding: 10,
          overflowY: "scroll",
          boxShadow: "0 4px 12px rgba(0,0,0,0.2)"
        }}>
          {messages.map((m, i) => (
            <div key={i} style={{ textAlign: m.sender === "bot" ? "left" : "right", margin: "5px 0" }}>
              <b>{m.sender === "bot" ? "Bot" : "You"}:</b> {m.text}
            </div>
          ))}
          <div style={{ display: "flex", marginTop: 10 }}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              style={{ flex: 1, padding: 5 }}
              placeholder="Ask about the textbook..."
            />
            <button onClick={sendMessage} style={{ padding: 5, marginLeft: 5 }}>Send</button>
          </div>
        </div>
      )}
    </div>
  );
}
