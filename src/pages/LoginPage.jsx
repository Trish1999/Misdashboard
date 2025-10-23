import React,{useState} from "react";
import {useNavigate} from "react-router-dom";
import styles from "../pages/styles.module.css";

const LoginPage=()=>{
   const[userid,setUserid]=useState("");
   const[password,setPassword]=useState("");
   const[role,setRole]=useState();
   const[error,setError]=useState("");
   const navigate=useNavigate();

const handelLogin=async(e)=>{
    e.preventDefault();
    setError("");
    try{
        const callapi= await fetch("https://tatvagyan.co.in/nipun/authUser",{
            method:"POST",
            headers:{
                'Content-Type': 'application/json',
                'api-key': '2f5a9e4f965022c43f2c91836ee2278d0f5b20b5cb1144e77f7ec7533e771b01',
                'Cookie': 'refreshToken=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJyYW1lc2hwYXRyYV9hYzA4ODlhYyIsImlhdCI6MTc2MTE5OTQxMywiZXhwIjoxNzYxODA0MjEzfQ.PhxRi7wa42vQU5cQYb595T165zk3zbEd8UGvnIlgOuc; refreshToken=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJyYW1lc2hwYXRyYV9hYzA4ODlhYyIsImlhdCI6MTc2MTIwMDUwOSwiZXhwIjoxNzYxODA1MzA5fQ.k1JMeT23s7STUjhFvKUJMS1YIbCpJsf7QpQ_gB_zAVo'
            },
            body:JSON.stringify({
                 "appType":"web",
                 "authId": userid,
                 "password": password

            })
    })

    const data=await callapi.json();
    const userData=data.userData;
    
    if(userData){
        const userRole=userData.userPermissions.map((r)=>r.app);
        const nav=userData.userPermissions.map((r)=>r.navs);
        const navs=nav[0];
        
        setRole(userRole)
        if(userRole.includes("nipun_report") && userRole.includes("nipun_mis")){
        navigate("/home", { state: { navs: nav } });
        }
        else if(userRole.includes("nipun_mis")){
            navigate("/mis",  { state: { navs: navs } });
        }
        else if(userRole.includes("nipun_report")){
            navigate("/report", { state: { navs: navs } });
        }
    }else{
        alert (data.message)}
   
    }
catch(error){
    console.log(error);
}
}
    

return(
    <div className={styles.main}>
      <h1 className={styles.title}> Login Page</h1>
      <form className={styles.form} onSubmit={handelLogin}>
        <label className={styles.label}>UserId :</label>
        <input 
        type="text"
        value={userid}
        placeholder="enter userid..."
        onChange={(e)=>setUserid(e.target.value)}
        className={styles.input}
        required
        />
        <br/>
        <label className={styles.label}>Password :</label>
        <input 
        type="password"
        value={password}
        placeholder="enter password..."
        onChange={(e)=>setPassword(e.target.value)}
        className={styles.input}
        required
        />
        <button type="subbmit" className={styles.button}>Login</button>
      </form>
    </div>
)
}

export default LoginPage;