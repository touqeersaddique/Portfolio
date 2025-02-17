import React from "react";
import theme_pattern from "../../assets/theme_pattern.svg";
import "./MyWork.css";
import { myWork } from "../../constants/myworkData";
const MyWork = () => {
  return (
    <div id="work" className="mywork">
      <div className="mywork-title">
        <h1>My latest work</h1>
        <img src={theme_pattern} alt="" />
      </div>{" "}
      <div className="mywork-container">
        {myWork.map((work) => (
          <img key={work.id} src={work.image} alt={work.title} />
        ))}
      </div>
    </div>
  );
};

export default MyWork;
