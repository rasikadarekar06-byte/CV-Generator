import React, { useRef, useContext } from "react";
import { CVContext } from "../CVContext";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function Preview() {
  const { cvData } = useContext(CVContext);
  const previewRef = useRef();

  const handleDownloadPDF = () => {
    const input = previewRef.current;
    html2canvas(input, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save("CV.pdf");
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>CV Preview</h2>
      <div
        ref={previewRef}
        style={{
          background: "#fff",
          padding: "30px",
          maxWidth: "800px",
          margin: "auto",
          fontFamily: "Arial, sans-serif",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        }}
      >
        {cvData.photo && (
          <img
            src={cvData.photo}
            alt="Profile"
            width="120"
            style={{ borderRadius: "50%", display: "block", margin: "0 auto 20px" }}
          />
        )}
        
        {/* Name */}
        <h1 style={{ fontSize: "2em", fontWeight: "bold", textAlign: "center", marginBottom: "5px" }}>
          {cvData.givenName} {cvData.familyName}
        </h1>
        
        {/* Job position */}
        <h3 style={{ textAlign: "center", fontStyle: "italic", color: "#555", marginBottom: "20px" }}>
          {cvData.jobPosition}
        </h3>

        {cvData.headline && <p style={{ textAlign: "center", color: "#777" }}><em>Used as headline</em></p>}

        <p><strong>Email:</strong> {cvData.email}</p>
        <p><strong>Phone:</strong> {cvData.phone}</p>
        <p><strong>Address:</strong> {cvData.address}, {cvData.postCode}, {cvData.city}</p>

        <h3 style={{ marginTop: "20px" }}>Education</h3>
        <p>{cvData.education}</p>

        <h3>Skills</h3>
        <p>{cvData.skills}</p>

        <h3>Languages</h3>
        <p>{cvData.languages}</p>

        <h3>Hobbies</h3>
        <p>{cvData.hobbies}</p>
      </div>

      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <button
          onClick={handleDownloadPDF}
          style={{
            padding: "10px 20px",
            background: "#007bff",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Download PDF
        </button>
      </div>
    </div>
  );
}
