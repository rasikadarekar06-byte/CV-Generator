import React, { useRef, useContext } from "react";
import { CVContext } from "../CVContext";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function Preview() {
  const { cvData, templateColor } = useContext(CVContext); // templateColor comes from context
  const cvRef = useRef();

  const handleDownload = () => {
    const input = cvRef.current;
    html2canvas(input, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save("my-cv.pdf");
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>CV Preview</h2>
      <div
        ref={cvRef}
        style={{
          background: "#fff",
          color: templateColor || "#000", // Use selected color or fallback black
          padding: "20px",
          width: "210mm",
          minHeight: "297mm",
          boxShadow: "0 0 5px rgba(0,0,0,0.2)",
          margin: "auto",
        }}
      >
        {cvData.photo && <img src={cvData.photo} alt="Profile" width="100" />}
        <p>
          <strong>Name:</strong> {cvData.givenName} {cvData.familyName}
        </p>
        <p>
          <strong>Desired Job:</strong> {cvData.jobPosition}
        </p>
        {cvData.headline && <p><em>Used as headline</em></p>}
        <p><strong>Email:</strong> {cvData.email}</p>
        <p><strong>Phone:</strong> {cvData.phone}</p>
        <p>
          <strong>Address:</strong> {cvData.address}, {cvData.postCode},{" "}
          {cvData.city}
        </p>
        <p><strong>Education:</strong> {cvData.education}</p>
        <p><strong>Skills:</strong> {cvData.skills}</p>
        <p><strong>Languages:</strong> {cvData.languages}</p>
        <p><strong>Hobbies:</strong> {cvData.hobbies}</p>
      </div>

      <button
        onClick={handleDownload}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          backgroundColor: templateColor || "#007bff",
          color: "#fff",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Download CV
      </button>
    </div>
  );
}
