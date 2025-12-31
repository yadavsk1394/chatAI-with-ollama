import React, { useState, useRef, useEffect } from "react";
import axios from "axios";

function App() {
  const [userText, setUserText] = useState("");            
  const [messages, setMessages] = useState([]);            
  const [loading, setLoading] = useState(false);           
  const chatEndRef = useRef(null);                         

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
  if (!userText.trim()) return;

  const userMessage = { type: "user", text: userText };
  setMessages((prev) => [...prev, userMessage]);
  setUserText("");
  setLoading(true);

  try {
    const res = await axios.post("http://192.168.5.151:5000/chat", { message: userText });
    let replyText = "";
    if (res.data.reply) replyText = res.data.reply;
    else if (res.data.status === "ok" && res.data.data?.message) replyText = res.data.data.message;
    else if (res.data.error) replyText = `❌ Server Error: ${res.data.error}`;
    else replyText = "❌ Error: Unknown response format";

    // Gradually display response
    let displayedText = "";
    const jarvisMessage = { type: "jarvis", text: "" };
    setMessages((prev) => [...prev, jarvisMessage]);

    for (let char of replyText) {
      displayedText += char;
      setMessages((prev) => {
        const newMessages = [...prev];
        newMessages[newMessages.length - 1] = { ...jarvisMessage, text: displayedText };
        return newMessages;
      });
      await new Promise((r) => setTimeout(r, 30)); // adjust speed here
    }
  } catch (err) {
    setMessages((prev) => [...prev, { type: "jarvis", text: "❌ Error: Could not get response" }]);
  } finally {
    setLoading(false);
  }
};

  const handleKeyPress = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <div style={styles.container}>
      <div style={styles.headerContainer}>
        <img src="https://cdn.pixabay.com/animation/2024/07/20/15/58/15-58-19-435_512.gif" alt="Happy New Year" style={styles.logo} />
        <h2 style={styles.header}>Chat with Sushil AI 🤖</h2>
      </div>

      <div style={styles.chatBox}>
        {messages.map((msg, index) => (
          <div
            key={index}
            style={{
              ...styles.message,
              alignSelf: msg.type === "user" ? "flex-end" : "flex-start",
              backgroundColor: msg.type === "user" ? "#ff6b6b" : "#ffeaa7",
              color: msg.type === "user" ? "#fff" : "#000",
              boxShadow: "0px 4px 8px rgba(0,0,0,0.1)",
            }}
          >
            {msg.text}
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>

      <div style={styles.inputContainer}>
        <input
          type="text"
          value={userText}
          onChange={(e) => setUserText(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Type your question here..."
          style={styles.input}
          disabled={loading}
        />
        <button onClick={sendMessage} style={styles.button} disabled={loading}>
          {loading ? "Thinking..." : "Send"}
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "100%",
    height: "100vh",
    margin: "auto",
    fontFamily: "Arial, sans-serif",
    display: "flex",
    flexDirection: "column", 
    background: "linear-gradient(to bottom, #fdfbfb, #ebedee)",
    borderRadius: "20px",
    padding: "20px",
    boxShadow: "0px 8px 20px rgba(0,0,0,0.2)",
  },
  headerContainer: {
    textAlign: "center",
    marginBottom: "10px",
  },
  logo: {
    width: "120px",
    marginBottom: "10px",
  },
  header: {
    color: "#ff4757",
    margin: 0,
  },
  chatBox: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    padding: "20px",
    border: "1px solid #ccc",
    borderRadius: "20px",
    backgroundColor: "#f9f9f9",
    overflowY: "auto",
    marginBottom: "10px",
  },
  message: {
    maxWidth: "70%",
    padding: "10px 15px",
    borderRadius: "20px",
    marginBottom: "10px",
    wordBreak: "break-word",
    transition: "all 0.3s ease",
  },
  inputContainer: {
    display: "flex",
    gap: "10px",
    position: "sticky",
    bottom: 0,
    background: "#fdfbfb",
    padding: "10px 0",
  },
  input: {
    flex: 1,
    padding: "10px 15px",
    fontSize: "16px",
    borderRadius: "20px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "10px 20px",
    fontSize: "16px",
    borderRadius: "20px",
    border: "none",
    backgroundColor: "#ff6b6b",
    color: "#fff",
    cursor: "pointer",
    transition: "background 0.3s",
  },
};

export default App;
