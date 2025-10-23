import React,{useState} from "react";
import styles from "../pages/styles.module.css";
import { useNavigate,useLocation } from "react-router-dom";

const ReportPage=()=>{
  const location = useLocation(); 
  const navigate=useNavigate();

  const handleLogout = () => {
    navigate("/");
  };

    return(
    <div className={styles.main}>
    <h1 className={styles.title}>wellcome to ReportPage</h1>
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

export default ReportPage;