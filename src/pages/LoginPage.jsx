import React,{useState} from "react";
import {useNavigate} from "react-router-dom";

const LoginPage=()=>{
   const[userid,setUserid]=useState("");
   const[password,setPassword]=useState("");
   const[role,setRole]=useState();
   const[error,setError]=useState("");
   const navigate=useNavigate();


// const users=[
//     {username:"admin",password:"admin123",role:"admin"},
//     {username:"user1",password:"user123",role:"mis"},
//     {username:"user2",password:"user123",role:"report"},
// ]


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
    const userRole=data.userData.userPermissions.map((r)=>r.app);
    if(data){
        setRole(userRole)
        if(userRole.includes("nipun_report") && userRole.includes("nipun_mis")){
        navigate("/home");
        }
        else if(userRole.includes("nipun_mis")){
            navigate("/mis");
        }
        else if(userRole.includes("nipun_report")){
            navigate("/report");
        }else setError("invalid user");
    }
}
catch(error){
    console.log(error);
}
}
    

return(
    <div>
      <h1>Login Page</h1>
      <form onSubmit={handelLogin}>
        <label>UserId :</label>
        <input 
        type="text"
        value={userid}
        placeholder="enter userid..."
        onChange={(e)=>setUserid(e.target.value)}
        />
        <br/>
        <label>Password :</label>
        <input 
        type="password"
        value={password}
        placeholder="enter password..."
        onChange={(e)=>setPassword(e.target.value)}
        />
        <button type="subbmit" >Login</button>
      </form>
    </div>
)
}

export default LoginPage;