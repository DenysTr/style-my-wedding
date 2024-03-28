import React from "react";
import logo from "../images/SMWLogo.png"; 
import { styleClasses } from "../styles";

function MaintenancePage() {
  const classes = styleClasses();

  return (
    <div className={classes.page}>
      <img src={logo} alt="Maintenance" className={classes.logo} />{" "}     
      <h1 className={classes.h1}>Our site is under maintenance</h1>
      <p className={classes.text}>
        You can contact us via :{" "}
        <a
          href="https://www.instagram.com/stylemywedding.ca/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Instagram
        </a>
      </p>
      <p>or </p>
      <p className={classes.text}>
        Email us : <a href="info@stylemywedding.ca">info@stylemywedding.ca</a>
      </p>
      <p className={classes.text}>
        Thanks for visiting. Looking forward to see you soon
      </p>
      <br />
    </div>
  );
}

export default MaintenancePage;
