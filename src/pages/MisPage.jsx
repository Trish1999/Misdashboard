import React,{useState} from "react";
import styles from "../pages/styles.module.css";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";

const MisPage=()=>{
  const location = useLocation();
  const navigate=useNavigate();

  const handleLogout = () => {
    navigate("/");
  };
  
    return(
    <div className={styles.main}>
    <h1 className={styles.title}>wellcome to MisPage</h1>
    <nav className={styles.navbar}>
      {location.state?.navs.map((n) =>(
          <button
            key={n}
            className={styles.navButton}
            onClick={() => alert(`Clicked ${n}`)}
          >
            {n}
          </button>
        ))
      }
      <button className={styles.navButton} onClick={handleLogout}>Logout</button>
    </nav>
   </div>
    )
}

export default MisPage;