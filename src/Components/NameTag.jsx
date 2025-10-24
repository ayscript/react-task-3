import { useState } from "react";
import "./NameTag.css";

const NameTag = () => {
  const [name, setName] = useState("");
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");

  return (
    <div className="name-tag-container">
      <div className="inputs">
        <input
          type="text"
          placeholder="First & Last Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Job Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
      </div>

      <div className="name-tag">
        <p className="hello">Hello, my name is</p>
        <h2 className="name">{name || "YOUR NAME"}</h2>
        <p className="job-title">{title || "Job Title"}</p>
        <p className="company">{company || "Company"}</p>
      </div>
    </div>
  );
};

export default NameTag;
