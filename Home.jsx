import React from "react";
import { Link } from "react-router-dom";
import { FaFileAlt, FaPenFancy, FaPalette, FaLightbulb, FaCheckCircle } from "react-icons/fa";

export default function Home() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", background: "#f4f7fb", minHeight: "100vh" }}>
      {/* Header Section */}
      <div style={{ textAlign: "center", padding: "50px 20px" }}>
        <h1 style={{ fontSize: "2.5rem", color: "#2c3e50" }}>Welcome to CV Builder</h1>
        <p style={{ fontSize: "1.2rem", color: "#555", maxWidth: "600px", margin: "10px auto" }}>
          Click below to generate your CV and see the preview.
        </p>
        <div style={{ marginTop: "20px" }}>
          <Link to="/editor">
            <button style={buttonStyle}>Generate CV</button>
          </Link>
          <Link to="/preview">
            <button style={{ ...buttonStyle, background: "#2ecc71" }}>Preview CV</button>
          </Link>
        </div>
      </div>

      {/* Feature Section */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
          maxWidth: "1000px",
          margin: "40px auto",
          padding: "0 20px",
        }}
      >
        {features.map((feature, index) => (
          <div key={index} style={cardStyle}>
            <div style={{ fontSize: "2rem", color: feature.color, marginBottom: "15px" }}>
              {feature.icon}
            </div>
            <h3 style={{ color: "#2c3e50" }}>{feature.title}</h3>
            <p style={{ color: "#666", fontSize: "0.95rem" }}>{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const buttonStyle = {
  padding: "10px 20px",
  margin: "0 10px",
  background: "#3498db",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
  fontSize: "1rem",
  transition: "0.3s",
};

const cardStyle = {
  background: "#fff",
  padding: "25px",
  borderRadius: "10px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  textAlign: "center",
  transition: "transform 0.3s ease, box-shadow 0.3s ease",
  cursor: "pointer",
  minHeight: "220px",
};

// Feature Data
const features = [
  {
    title: "Enhance your CV with Expert Content",
    description: "Boost your chances of landing your dream job with tailored content and suggestions.",
    icon: <FaFileAlt />,
    color: "#3498db",
  },
  {
    title: "CV & Cover Letter in One Place",
    description: "Create both documents seamlessly without switching tools.",
    icon: <FaPenFancy />,
    color: "#9b59b6",
  },
  {
    title: "Professionally Designed Templates",
    description: "Choose from modern, elegant, and creative layouts to suit your style.",
    icon: <FaPalette />,
    color: "#e67e22",
  },
  {
    title: "Expert Tips & Guidance",
    description: "Step-by-step CV-building advice for beginners and pros alike.",
    icon: <FaLightbulb />,
    color: "#f1c40f",
  },
  {
    title: "Apply for Jobs with Confidence",
    description: "Submit your application knowing your CV stands out.",
    icon: <FaCheckCircle />,
    color: "#2ecc71",
  },
];
