import React, { useState } from 'react';
import DashboardLayout from "../layouts/DashboardLayout";
import { 
  FaStore, 
  FaGlobe, 
  FaBell, 
  FaLock, 
  FaSave, 
  FaCloudUploadAlt 
} from 'react-icons/fa';

export default function Setting() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <DashboardLayout>
      <div className="settings-container">
        <header className="settings-header-section">
          <div>
            <h1 className="settings-header">System Settings</h1>
            <p className="settings-subtitle">Manage your restaurant configuration and preferences.</p>
          </div>
          <button className="btn-save">
            <FaSave /> Save Changes
          </button>
        </header>

        <div className="settings-grid">
          
          {/* Section 1: Restaurant Profile */}
          <div className="settings-card">
            <div className="card-header">
              <FaStore className="card-icon" />
              <h2 className="card-title">Restaurant Profile</h2>
            </div>
            <div className="card-body">
              <div className="avatar-upload">
                <div className="avatar-preview">
                  <FaCloudUploadAlt />
                </div>
                <button className="btn-secondary">Change Logo</button>
              </div>
              <div className="form-group">
                <label>Restaurant Name</label>
                <input type="text" className="form-input" placeholder="e.g. Gourmet Kitchen" defaultValue="Smart Restaurant" />
              </div>
              <div className="form-group">
                <label>Business Email</label>
                <input type="email" className="form-input" defaultValue="admin@smartrest.com" />
              </div>
              <div className="form-group">
                <label>Contact Number</label>
                <input type="text" className="form-input" defaultValue="+20 123 456 789" />
              </div>
            </div>
          </div>

          {/* Section 2: Localization */}
          <div className="settings-card">
            <div className="card-header">
              <FaGlobe className="card-icon" />
              <h2 className="card-title">Localization</h2>
            </div>
            <div className="card-body">
              <div className="form-group">
                <label>Currency Symbol</label>
                <select className="form-select">
                  <option>EGP (Egyptian Pound)</option>
                  <option>USD ($) - US Dollar</option>
                  <option>EUR (€) - Euro</option>
                </select>
              </div>
              <div className="form-group">
                <label>Time Zone</label>
                <select className="form-select">
                  <option>(GMT+02:00) Cairo</option>
                  <option>(GMT+00:00) UTC</option>
                </select>
              </div>
              <hr className="divider" />
              <div className="toggle-group">
                <div className="toggle-text">
                  <span>Dark Mode Interface</span>
                  <p>Reduce eye strain in low-light environments.</p>
                </div>
                <label className="switch">
                  <input 
                    type="checkbox" 
                    checked={darkMode} 
                    onChange={() => setDarkMode(!darkMode)} 
                  />
                  <span className="slider"></span>
                </label>
              </div>
            </div>
          </div>

          {/* Section 3: Notifications */}
          <div className="settings-card">
            <div className="card-header">
              <FaBell className="card-icon" />
              <h2 className="card-title">Notifications</h2>
            </div>
            <div className="card-body">
              <div className="toggle-group">
                <div className="toggle-text">
                  <span>Order Alerts</span>
                  <p>Receive sound notifications for new orders.</p>
                </div>
                <label className="switch">
                  <input type="checkbox" defaultChecked />
                  <span className="slider"></span>
                </label>
              </div>
              <div className="toggle-group mt-15">
                <div className="toggle-text">
                  <span>Stock Warnings</span>
                  <p>Notify when ingredients are low.</p>
                </div>
                <label className="switch">
                  <input type="checkbox" />
                  <span className="slider"></span>
                </label>
              </div>
            </div>
          </div>

          {/* Section 4: Security */}
          <div className="settings-card">
            <div className="card-header">
              <FaLock className="card-icon" />
              <h2 className="card-title">Security</h2>
            </div>
            <div className="card-body">
              <p className="info-text">Last password change: 2 months ago</p>
              <button className="btn-outline">Change Password</button>
              <button className="btn-outline danger">Enable Two-Factor Auth</button>
            </div>
          </div>

        </div>
      </div>
    </DashboardLayout>
  );
}