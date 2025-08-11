import React, { useContext } from "react";
import { CVContext } from "../CVContext";
import { useNavigate } from "react-router-dom";
import "./Editor.css"; // Import our CSS

export default function Editor() {
  const { cvData, setCvData } = useContext(CVContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    if (type === "checkbox") {
      setCvData({ ...cvData, [name]: checked });
    } else if (type === "file") {
      setCvData({ ...cvData, [name]: URL.createObjectURL(files[0]) });
    } else {
      setCvData({ ...cvData, [name]: value });
    }
  };

  return (
    <div className="editor-container">
      <h2>Personal Details</h2>

      <div className="form-group">
        <label>Photo:</label>
        <input type="file" name="photo" onChange={handleChange} />
      </div>

      <div className="form-group">
        <label>Given Name:</label>
        <input
          type="text"
          name="givenName"
          value={cvData.givenName}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label>Family Name:</label>
        <input
          type="text"
          name="familyName"
          value={cvData.familyName}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label>Desired Job Position:</label>
        <input
          type="text"
          name="jobPosition"
          value={cvData.jobPosition}
          onChange={handleChange}
        />
      </div>

      <div className="form-group checkbox-group">
        <input
          type="checkbox"
          name="headline"
          checked={cvData.headline}
          onChange={handleChange}
        />
        <label>Use as headline</label>
      </div>

      <div className="form-group">
        <label>Email:</label>
        <input
          type="email"
          name="email"
          value={cvData.email}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label>Phone:</label>
        <input
          type="text"
          name="phone"
          value={cvData.phone}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label>Address:</label>
        <input
          type="text"
          name="address"
          value={cvData.address}
          onChange={handleChange}
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Post Code:</label>
          <input
            type="text"
            name="postCode"
            value={cvData.postCode}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>City:</label>
          <input
            type="text"
            name="city"
            value={cvData.city}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="form-group">
        <label>Education:</label>
        <textarea
          name="education"
          value={cvData.education}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label>Skills:</label>
        <textarea
          name="skills"
          value={cvData.skills}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label>Languages:</label>
        <textarea
          name="languages"
          value={cvData.languages}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label>Hobbies:</label>
        <textarea
          name="hobbies"
          value={cvData.hobbies}
          onChange={handleChange}
        />
      </div>

      <button className="save-btn" onClick={() => navigate("/preview")}>
        Save & Preview
      </button>
    </div>
  );
}
