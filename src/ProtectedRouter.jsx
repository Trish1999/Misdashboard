import React,{useState} from "react";
import {Navigate} from "react-router-dom";

export default  function ProtectedRouter({children,role}){
console.log(role);
   if(!role.includes("nipun_report") && !role.includes("nipun_mis")){
    console.log("abc");
    return <Navigate to="/"></Navigate> ;
}
   return children;
}