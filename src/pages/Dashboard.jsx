import Chart from "../components/Chart";
import image from "../img/burger.png";
import DashboardLayout from "../layouts/DashboardLayout";
import { FaArrowUp, FaExclamationTriangle } from "react-icons/fa";
import "../styles/dashboard.css";

export default function Dashboard() {
  const chartData = [
    { name: "Sun", sales: 2000 },
    { name: "Mon", sales: 3500 },
    { name: "Tue", sales: 4200 },
    { name: "Wed", sales: 2000 },
    { name: "Thur", sales: 3500 },
    { name: "Fri", sales: 4800 }, 
  ];

  return (
    <DashboardLayout>
      <div className="content">
        {/* Top Cards Section */}
        <div className="top-cards">
          <div className="stat-card dark-green">
            <div className="card-text">
              <span>Total Sales</span>
              <h2>22000<small>EGP</small></h2>
            </div>
            <span className="trend-badge"><FaArrowUp /> 18%</span>
          </div>

          <div className="stat-card light-green1">
            <div className="card-text">
              <span>Food Waste</span>
              <h2>6%</h2>
            </div>
            <span className="waste-badge">6%</span>
          </div>

          <div className="stat-card orange-card">
            <div className="card-text">
              <span>Top Dish</span>
              <h2>Burger</h2>
            </div>
            <img src={image} className="burger-img" alt="burger" />
          </div>
        </div>

        {/* Charts & Top Selling Section */}
        <div className="charts-section">
          <div className="chart-container">
            <h3>Weekly Sales</h3>
            <Chart data={chartData} />
          </div>

          <div className="top-dishes">
            <h3>Top Selling</h3>
            <div className="dish-item">
              <div className="dish-info"><span>1. Burger</span><span>16%</span></div>
              <div className="progress-bar"><div className="progress-fill green" style={{ width: '16%' }}></div></div>
            </div>
            <div className="dish-item">
              <div className="dish-info"><span>2. Pasta</span><span>96%</span></div>
              <div className="progress-bar"><div className="progress-fill orange" style={{ width: '96%' }}></div></div>
            </div>
            <div className="dish-item">
              <div className="dish-info"><span>3. Fish</span><span>36%</span></div>
              <div className="progress-bar"><div className="progress-fill light-green" style={{ width: '36%' }}></div></div>
            </div>
          </div>
        </div>

        {/* Alerts Section - Now horizontal */}
        <div className="alerts-section">
          <div className="alert-box stock-alert">
            <div className="alert-content-wrapper">
              <div className="alert-icon"><FaExclamationTriangle /></div>
              <div className="alert-content">
                <h4>Low Stock Alert - <span>Cheese</span></h4>
                <p>Cheese stock is below the limit. Please restock soon.</p>
              </div>
            </div>
            <button className="alert-btn">View</button>
          </div>

          <div className="alert-box waste-reduction">
            <div className="alert-content-wrapper">
              <div className="alert-icon orange-icon"></div>
              <div className="alert-content">
                <h4>Food Waste Reduction</h4>
                <p>Reduced by <span className="highlight">15%</span> this month</p>
              </div>
            </div>
            <button className="alert-btn">Show</button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}