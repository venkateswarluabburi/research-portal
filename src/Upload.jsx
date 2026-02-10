import { useState } from "react";

function Upload({ onAnalyze }) {
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleAnalyze = async () => {
    if (!file) {
      alert("Please select a file first");
      return;
    }

    const text = await file.text(); // reads file content
    onAnalyze(text);
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <input type="file" accept=".txt,.pdf" onChange={handleFileChange} />
      <button onClick={handleAnalyze} style={{ marginLeft: "10px" }}>
        Analyze Document
      </button>
    </div>
  );
}

export default Upload;
