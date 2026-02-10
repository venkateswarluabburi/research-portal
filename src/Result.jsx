import React from "react";

function Result({ data }) {
  return (
    <div style={{ marginTop: "30px" }}>
      <h2>Analysis Result</h2>

      <p><strong>Management Tone:</strong> {data.tone}</p>
      <p><strong>Confidence Level:</strong> {data.confidence}</p>

      <h4>Key Positives</h4>
      <ul>
        {data.positives.map((p, i) => (
          <li key={i}>{p}</li>
        ))}
      </ul>

      <h4>Key Concerns</h4>
      <ul>
        {data.concerns.map((c, i) => (
          <li key={i}>{c}</li>
        ))}
      </ul>

      <p><strong>Forward Guidance:</strong> {data.guidance}</p>

      <h4>Growth Initiatives</h4>
      <ul>
        {data.initiatives.map((g, i) => (
          <li key={i}>{g}</li>
        ))}
      </ul>
      <hr style={{ margin: "30px 0" }} />

<h2>Methodology</h2>

<ul>
  <li>
    <strong>Document Ingestion:</strong> The uploaded earnings call transcript
    is read as plain text and processed entirely on the client side.
  </li>

  <li>
    <strong>Sentiment & Tone Detection:</strong> Management tone is inferred using
    keyword-based heuristics (e.g., “optimistic”, “strong”, “cautious”, “risk”)
    mapped to predefined sentiment categories.
  </li>

  <li>
    <strong>Confidence Assessment:</strong> Confidence level is derived from the
    frequency and strength of forward-looking and assertive statements.
  </li>

  <li>
    <strong>Key Positives & Concerns:</strong> Positive growth indicators and risk
    factors are extracted using rule-based phrase matching to avoid ambiguity.
  </li>

  <li>
    <strong>Forward Guidance:</strong> Guidance is summarized only when explicitly
    mentioned in the document, ensuring no assumptions are introduced.
  </li>

  <li>
    <strong>Reliability:</strong> All outputs are strictly derived from the uploaded
    text, eliminating hallucination risk and ensuring analyst-verifiable results.
  </li>
</ul>

    </div>
  );
}

export default Result;

