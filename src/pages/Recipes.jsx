import DashboardLayout from "../layouts/DashboardLayout";


export default function Recipes() {
  return (
    <DashboardLayout>
      

        <div className="recipe-card">
          <div className="card-top-section">
            <div className="recipe-info">
              <h2>Chicken Alfredo</h2>
              <p className="recipe-description">
                Steamed chicken with creamy Alfredo sauce...
              </p>
            </div>
            <div className="recipe-image-container">
              <img src="path_to_your_image.jpg" alt="Chicken Alfredo" />
            </div>
          </div>

          <hr className="divider" />

          <div className="ingredients-section">
            <h3>Ingredients</h3>
            <ul className="ingredients-list">
              <li><span className="dot"></span> 100g Fresh Pasta</li>
              <li><span className="dot"></span> 150ml Heavy Cream</li>
              <li><span className="dot"></span> 50g Parmesan</li>
            </ul>
          </div>

          <hr className="divider" />

          <div className="card-footer">
            <div className="action-btns">
              <button className="btn-select">Select</button>
              <button className="btn-generate">✓ Generate</button>
            </div>

            <div className="price-box">
              <div className="price-row">
                <span className="price-label">Ingredient Cost:</span>
                <span className="price-value">110 EGP</span>
              </div>
              <div className="price-row">
                <span className="price-label">Estimated Profit:</span>
                <span className="price-value profit">320 EGP</span>
              </div>
            </div>
          </div>
          
          
        </div>
         


    </DashboardLayout>
  );
}