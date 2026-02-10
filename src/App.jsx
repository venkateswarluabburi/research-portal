import Upload from "./Upload";
import Result from "./Result";
import { useState } from "react";

function App() {
  const [analysis, setAnalysis] = useState(null);

  const handleAnalyze = (text) => {
    console.log("Document text:", text);
    setAnalysis({
      tone: "Optimistic",
      confidence: "High",
      positives: ["Revenue growth", "Market expansion"],
      concerns: ["Rising costs"],
      guidance: "Moderate growth expected",
      initiatives: ["New products", "Geographic expansion"],
    });
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>Research Portal - Earnings Call Analyzer</h1>
      <Upload onAnalyze={handleAnalyze} />
      {analysis && <Result data={analysis} />}
    </div>
  );
}

export default App;
