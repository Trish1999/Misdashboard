import React,{useState} from "react";
import {Link} from "react-router-dom";

const HomePage=()=>{
    return(
        <div>
            <h1>wellcome to HomePage</h1>
                <nav>
                <Link to="/mis">
                <button >mis page</button>
                </Link>
                <br/>
                <Link to="/report">
                <button>report page</button>
                </Link>
                </nav>
        </div>
    );
}

export default HomePage;