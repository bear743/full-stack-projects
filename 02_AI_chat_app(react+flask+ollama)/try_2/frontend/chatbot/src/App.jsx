import React, {useState} from 'react'

function App() {
  const [text, setText] = useState("");
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  async function sendMessage(e) {
    e.preventDefault();

    const trimedText = text.trim()
    if(trimedText === "") return;

    const newUserMessage = {role: "user", content: text};
    setMessages((prev) => [...prev, newUserMessage])
    setIsLoading(true);
    setText("")

    const historyToSend = [...messages, newUserMessage];

    const res = await fetch("http://localhost:5001/ai", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({messages: historyToSend}),
    });

    const data = await res.json();

    setMessages((prev) => [...prev, {role: "ai", content: data.reply}]);
    setIsLoading(false);
  }

function newChat(){
  setMessages([]);
  setText("");
}

  return (
    <div>
      <div>
        <button onClick={newChat}>New Chat</button>
      </div>

      <div>
        {messages.map((msg, idx) => (
          <div key={idx}>
            <strong>{msg.role}: </strong>{msg.content}
          </div>
        ))}
      </div>

      {isLoading && <p>Loading...</p>}

      <div>
        <form onSubmit={sendMessage}>
          <input type="text" placeholder='Enter text here' value={text} onChange={(e) => {setText(e.target.value)}}/>
          <button>Send</button>
        </form>
      </div>
    </div>
  )
}

export default App