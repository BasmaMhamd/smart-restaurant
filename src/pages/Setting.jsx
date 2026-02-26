import DashboardLayout from "../layouts/DashboardLayout";
import { FaFileDownload, FaPrint, FaFilter } from 'react-icons/fa';
export default function Setting() {
  
  
  return (
    <DashboardLayout>
 
    

      


  
    <div className="settings-container">
      <h1 className="settings-header">Settings</h1>

      <div className="settings-grid">
        
        {/* Section 1: General Info */}
        <div className="settings-card">
          <h2 className="card-title">Restaurant Profile</h2>
          <div className="form-group">
            <label>Restaurant Name</label>
            <input type="text" className="form-input" defaultValue="Smart Restaurant" />
          </div>
          <div className="form-group">
            <label>Business Email</label>
            <input type="email" className="form-input" defaultValue="admin@smartrest.com" />
          </div>
        </div>

        {/* Section 2: Regional Settings */}
        <div className="settings-card">
          <h2 className="card-title">Localization</h2>
          <div className="form-group">
            <label>Currency Symbol</label>
            <select className="form-select">
              <option>EGP (Egyptian Pound)</option>
              <option>USD ($)</option>
            </select>
          </div>
          <div className="form-group flex-row">
            <label>Dark Mode Interface</label>
            <input type="checkbox" />
          </div>
        </div>

      </div>

      <button className="save-btn">Save Configurations</button>
    </div>





    </DashboardLayout>
  );
}