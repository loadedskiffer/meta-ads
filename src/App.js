// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

function Home() {
  return (
    <div style={styles.container}>
      <h1>Test Meta App</h1>
      <p>This is a sandbox test app for Meta Marketing API integration.</p>
      <Link to="/privacy" style={styles.link}>View Privacy Policy</Link>
    </div>
  );
}

function PrivacyPolicy() {
  return (
    <div style={styles.container}>
      <h1>Privacy Policy</h1>
      <p>
        This is a test Privacy Policy for our sandbox app. We do not collect any personal data
        in this testing environment.
      </p>
      <Link to="/" style={styles.link}>Back to Home</Link>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "600px",
    margin: "50px auto",
    fontFamily: "Arial, sans-serif",
    textAlign: "center",
  },
  link: {
    display: "inline-block",
    marginTop: "20px",
    color: "#1877f2",
    textDecoration: "none",
    fontWeight: "bold",
  },
};

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
      </Routes>
    </Router>
  );
}
