import React from "react";
import { styleClasses } from "../styles";

function StartPage () {
  
    const classes = styleClasses();
  
    return (
      <div className={classes.page}>        
        <h1 className={classes.h1}>LET'S MAKE A MAGGIC WEDDING</h1>     
        <br/>
      </div>
    );
  }
  
  export default StartPage;