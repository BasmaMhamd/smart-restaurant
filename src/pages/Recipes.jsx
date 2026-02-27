import React from 'react';
import DashboardLayout from "../layouts/DashboardLayout";


export default function Recipes() {
  return (
    <DashboardLayout>
      <div className="recipes-page-wrapper">
        <div className="recipe-card-large">
          
          {/* القسم العلوي: العنوان، الوصف والفيديو */}
          <div className="card-header-section">
            <div className="recipe-main-info">
              <span className="premium-tag">Featured Recipe</span>
              <h1 className="recipe-title">Chicken Alfredo</h1>
              <p className="recipe-lead-text">
                Indulge in a classic Italian masterpiece. Our Chicken Alfredo features 
                silky fettuccine, a rich handcrafted Parmesan cream sauce, and 
                perfectly seared herb chicken breasts.
              </p>
              
              <div className="recipe-meta">
                <div className="meta-item">
                  <span className="meta-label">Prep Time</span>
                  <span className="meta-value">25 Mins</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">Difficulty</span>
                  <span className="meta-value">Medium</span>
                </div>
              </div>
            </div>

            <div className="recipe-video-box">
              <video 
                src="path_to_your_video.mp4" 
                autoPlay 
                muted 
                loop 
                playsInline
                className="main-recipe-video"
              >
                Your browser does not support the video tag.
              </video>
              <div className="video-overlay-gradient"></div>
            </div>
          </div>

          <hr className="premium-divider" />

          {/* قسم المكونات بتصميم Grid */}
          <div className="ingredients-container">
            <h3 className="section-subtitle">Required Ingredients</h3>
            <ul className="ingredients-grid">
              <li><span className="dot-icon"></span> 200g Fresh Fettuccine</li>
              <li><span className="dot-icon"></span> 150ml Premium Heavy Cream</li>
              <li><span className="dot-icon"></span> 80g Aged Parmesan Cheese</li>
              <li><span className="dot-icon"></span> 200g Chicken Breast</li>
              <li><span className="dot-icon"></span> Fresh Garlic & Parsley</li>
              <li><span className="dot-icon"></span> Sea Salt & Black Pepper</li>
            </ul>
          </div>

          <hr className="premium-divider" />

          {/* الفوتر: الحسابات المالية والأزرار */}
          <div className="card-action-footer">
            <div className="financial-summary">
              <div className="stat-box">
                <span className="stat-label">Ingredient Cost</span>
                <span className="stat-value">110.00 EGP</span>
              </div>
              <div className="stat-box profit-highlight">
                <span className="stat-label">Estimated Profit</span>
                <span className="stat-value">320.00 EGP</span>
              </div>
            </div>

            <div className="buttons-group">
              <button className="btn-secondary-large">View Full Recipe</button>
              <button className="btn-primary-large">✓ Generate Order</button>
            </div>
          </div>

        </div>
      </div>
    </DashboardLayout>
  );
}