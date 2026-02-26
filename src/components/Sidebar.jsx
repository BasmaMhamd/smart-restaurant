import { useAuth } from"../context/AuthContext";
import "../styles/layout.css";
import logo from "../img/dinner-img.png";
import {SidebarData} from "./Data";
import { NavLink } from "react-router-dom";
import { useState } from "react";
import { FaSignOutAlt } from "react-icons/fa";


 const Sidebar=()=> {
  const { logout } = useAuth();
  const [selected,setSelected]=useState(0);
  return (
    
    
   
    <div className="sidebar">
    
     <div className="logo">
           <img src={logo} alt=""/>
           <span className="smart-logo">Smart Restaurant</span>
      </div>

      <div className="menu">
          {SidebarData.map((item,index)=>
            {
              return(
                <NavLink 
                
                to={item.path}
                
                key={index}
                className={({isActive})=>isActive?"menu-item active" :"menu-item"}
                  
                >
                  <item.icon/>
                  <span>
                    {item.heading}
                  </span>

                </NavLink>

              )
            })}
          


       <button className="logout-btn" onClick={logout}><span className="log-logo"><FaSignOutAlt/></span>Logout</button>
      </div>
      </div>
    
  );
}
export default Sidebar
