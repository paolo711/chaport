import React from "react";
import { userData } from "../../constants/userData";
import Education from "./Education";
import "./ExpEdu.css";

const ExpEdu = () => {
  return (
    <div className="expedu" id="expedu">
      <div className="expedu-content">
        <div className="expedu-content-title">
          <h2 className="section-title">{userData.experienceData.title}</h2>
        </div>
        <div className="expedu-content-description">
          <p className="section-desc">{userData.experienceData.desc}</p>
        </div>
        <div className="expedu-sections">
          <div className="exp-edu-details">
            <Education />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpEdu;
