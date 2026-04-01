import React, { useState } from "react";
import axios from "axios";

function App() {
  const [form, setForm] = useState({
    name: "",
    date: "",
    type: "",
    notes: ""
  });

  const [chat, setChat] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    await axios.post("http://127.0.0.1:8000/log", form);
    alert("Saved!");
  };

  const handleAI = async () => {
    const res = await axios.post("http://127.0.0.1:8000/ai", {
      message: chat
    });

    const data = res.data;

    setForm({
      ...form,
      name: data.name,
      date: new Date().toISOString().split("T")[0],
      type: data.type,
      notes: data.notes
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Log HCP Interaction</h2>

      <input name="name" placeholder="HCP Name" onChange={handleChange} /><br /><br />
      <input name="date" type="date" onChange={handleChange} /><br /><br />
      <input name="type" placeholder="Interaction Type" onChange={handleChange} /><br /><br />

      <textarea name="notes" placeholder="Notes" onChange={handleChange}></textarea><br /><br />

      <button onClick={handleSubmit}>Submit</button>

      <hr />

      <h3>AI Assistant</h3>
      <textarea onChange={(e) => setChat(e.target.value)}></textarea><br />
      <button onClick={handleAI}>Auto Fill</button>
    </div>
  );
}

export default App;