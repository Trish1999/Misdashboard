import React,{useState} from "react";
import {Link,useLocation} from "react-router-dom";
import styles from "../pages/styles.module.css";

const HomePage=()=>{
  const location = useLocation();
  const navs = location.state?.navs; 
  const misnavs = navs[0]; 
  const reportnavs = navs[1]; 

    return(
        <div className={styles.main}>
            <h1 className={styles.title }>wellcome to HomePage</h1>
                <nav className={styles.navbar}>
                <Link to="/mis"
                 state={{ navs: misnavs }}>
                <button  className={styles.navButton}>mis page</button>
                </Link>
                <br/>
                <Link to="/report"
                 state={{ navs: reportnavs }}>
                <button className={styles.navButton}>report page</button>
                </Link>
                <br/>
                <Link to="/">
                <button className={styles.navButton}>Logout</button>
                </Link>
                </nav>
        </div>
    );
}

export default HomePage;