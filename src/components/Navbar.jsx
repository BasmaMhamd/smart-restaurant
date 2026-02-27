import "../styles/layout.css";
import { useLocation } from "react-router-dom";
import { FaUserCircle, FaSearch } from "react-icons/fa";
import { useState } from "react";

const Navbar = ({ inventoryItems = [], setFilteredItems }) => {
  const location = useLocation();
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const getHeader = () => {
    switch (location.pathname) {
      case "/dashboard": return "Dashboard";
      case "/inventory": return "Inventory Management";
      case "/recipes": return "Recipe Generator";
      case "/report": return "Reports";
      case "/setting": return "Settings";
      case "/recommend": return "Recommendation";
      case "/sales": return "Sales Overview"; // Added this
      default: return "Smart Restaurant";
    }
  };

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    
    // Fixed: .filter() instead of .filtered() and .includes() instead of .include()
    const filtered = inventoryItems.filter((item) =>
      item.name.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredItems(filtered);
  };

  const getPageActions = () => {
    switch (location.pathname) {
      case "/dashboard":
        return <button className="nav-btn">Refresh Stats</button>;
      case "/inventory":
        return (
          <>
            <div className="search-container">
              <FaSearch className="search-icon-inside" />
              <input
              
                type="text"
                value={searchTerm}
                className="search-input"
                onChange={handleSearch}
                placeholder="Search inventory..."
              />
            </div>
            <button className="nav-btn">Add Item</button>
            <button className="nav-btn">Export</button>
          </>
        );
      case "/sales":
        return <button className="nav-btn">New Order</button>;
      case "/recipes":
        return <button className="nav-btn">Generate Recipe</button>;
      default:
        return null;
    }
  };

  return (
    <div className="navbar">
      <div className="nav-left">
        <span className="nav-title">{getHeader()}</span>
      </div>
      <div className="nav-right">
        <div className="actions">{getPageActions()}</div>
        <div className="profile">
  <FaUserCircle
    className="profile-icon"
    onClick={() => setProfileOpen(!profileOpen)}
  />
  
  {profileOpen && (
    <div className="profile-dropdown">
      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        <li style={{ padding: '8px', cursor: 'pointer', fontSize: '14px' }}>Profile Settings</li>
        <li style={{ padding: '8px', cursor: 'pointer', fontSize: '14px', color: 'red' }}>Logout</li>
      </ul>
    </div>
  )}
</div>
      </div>
    </div>
  );
};

export default Navbar;