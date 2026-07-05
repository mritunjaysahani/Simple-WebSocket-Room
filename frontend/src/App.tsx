import { useEffect, useRef, useState } from "react";

function App() {
  const [messages, setMessages] = useState<string[]>([]);
  const [input, setInput] = useState("");

  const ws = useRef<WebSocket | null>(null);

  useEffect(() => {
    ws.current = new WebSocket("ws://localhost:8080");

    ws.current.onopen = () => {
      console.log("Connected");
    };

    ws.current.onmessage = (event) => {
      setMessages((prev) => [...prev, event.data]);
    };

    ws.current.onclose = () => {
      console.log("Disconnected");
    };

    return () => {
      ws.current?.close();
    };
  }, []);

  const sendMessage = () => {
    if (!input.trim()) return;

    ws.current?.send(input);
    setInput("");
  };

  return (
    <div className="min-h-screen bg-slate-900 flex justify-center items-center">
      <div className="w-full max-w-xl bg-slate-800 rounded-xl shadow-xl p-6">

        <h1 className="text-3xl font-bold text-center text-white mb-5">
            Welcome To ChatRoom
        </h1>

        <div className="bg-slate-700 h-96 rounded-lg overflow-y-auto p-4 space-y-3">
          {messages.map((msg, index) => (
            <div
              key={index}
              className="bg-slate-600 text-white p-3 rounded-lg"
            >
              {msg}
            </div>
          ))}
        </div>

        <div className="flex gap-3 mt-5">
          <input
            className="flex-1 bg-slate-700 rounded-lg p-3 text-white outline-none"
            placeholder="Type message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") sendMessage();
            }}
          />

          <button
            onClick={sendMessage}
            className="bg-blue-600 hover:bg-blue-500 px-6 rounded-lg text-white font-semibold transition"
          >
            Send
          </button>
        </div>

      </div>
    </div>
  );
}

export default App;