import React from "react"
import Navbar from "../components/Navbar";

import Sidebar from "../components/Sidebar";
import "../styles/layout.css"

export default function DashboardLayout  ({children}){
   
    return (
    <div className="App">
      <div className="AppGlass">
        <Sidebar/>
        <Navbar/>
        <div className="main-content">{children}</div>
        

      
      </div>
    </div>
  );
}
