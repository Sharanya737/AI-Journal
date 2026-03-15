import React, { useState } from "react";
import axios from "axios";

function App() {

  const userId = "123";

  const [text, setText] = useState("");
  const [ambience, setAmbience] = useState("forest");
  const [entries, setEntries] = useState([]);
  const [analysis, setAnalysis] = useState(null);

  const saveEntry = async () => {

    await axios.post(
      "http://localhost:5001/api/journal",
      { userId, ambience, text }
    );

    alert("Saved!");
  };

  const loadEntries = async () => {

    const res = await axios.get(
      "http://localhost:5001/api/journal/" + userId
    );

    setEntries(res.data);

  };

  const analyze = async () => {

    const res = await axios.post(
      "http://localhost:5001/api/journal/analyze",
      { text }
    );

    setAnalysis(res.data);

  };

  return (

    <div style={{ padding: 20 }}>

      <h2>AI Journal</h2>

      <select
        value={ambience}
        onChange={(e) => setAmbience(e.target.value)}
      >

        <option value="forest">forest</option>
        <option value="ocean">ocean</option>
        <option value="mountain">mountain</option>

      </select>

      <br/><br/>

      <textarea
        rows="4"
        cols="40"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <br/><br/>

      <button onClick={saveEntry}>Save Entry</button>
      <button onClick={analyze}>Analyze</button>
      <button onClick={loadEntries}>View Entries</button>

      {analysis && (

        <div>

          <h3>Analysis</h3>

          Emotion: {analysis.emotion}

          <br/>

          Keywords: {analysis.keywords.join(", ")}

          <br/>

          Summary: {analysis.summary}

        </div>

      )}

      <h3>Entries</h3>

      {entries.map((e) => (

        <div key={e.id}>
          {e.ambience} — {e.text}
        </div>

      ))}

    </div>

  );
}

export default App;

