import Chart from "../components/Chart"; // الفانكشن الجاهزة عندك
import { FaPlus } from "react-icons/fa";
import DashboardLayout from "../layouts/DashboardLayout";



export default function SalesAnalysis() {
  const chartData = [
    { name: "Sun", sales: 200 },
    { name: "Mon", sales: 350 },
    { name: "Tue", sales: 420 },
    { name: "Wed", sales: 400 },
    { name: "Thu", sales: 410 },
    { name: "Fri", sales: 300 },
    { name: "Sat", sales: 500 },
  ];

  return (
<DashboardLayout>

     
      {/* Chart Section */}
      <div className="main-chart-card">
        <div className="chart-header">
          <h3>Sales Overview</h3>
          
          <div className="chart-tabs">
            <button className="add-btn">
          <FaPlus /> Add Ingredient
          </button>
            <span>Daily</span>
            <span className="active-tab">Weekly</span>
            <span>Monthly</span>
            <span>Seasonal</span>
            
          </div>
        </div>
        <div className="chart-body">
          <Chart data={chartData} />
        </div>
      </div>

      {/* Tables Section (Two Columns) */}
      <div className="analysis-grid">
        {/* Top Performing Dishes */}
        <div className="table-card">
          <h3>Top Performing Dishes</h3>
          <table className="mini-table">
            <thead>
              <tr>
                <th>Dish</th>
                <th>Quantity</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Chicken Breast</td><td>$13,000</td><td><button className="status-btn ok">OK</button></td></tr>
              <tr><td>Cheese</td><td>$10,020</td><td><button className="status-btn warn">Low Stock</button></td></tr>
              <tr><td>Tomato</td><td>$8,296</td><td><button className="status-btn ok">OK</button></td></tr>
            </tbody>
          </table>
        </div>

        {/* Underperforming Dishes */}
        <div className="table-card">
          <h3>Underperforming Dishes</h3>
          <table className="mini-table">
            <thead>
              <tr>
                <th>Dish</th>
                <th>Revenue</th>
                <th>Gap</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Seafood Pasta</td><td>$1,200</td><td><span className="gap-text red">-15%</span></td></tr>
              <tr><td>Chicken Alfredo</td><td>$900</td><td><span className="gap-text red">-22%</span></td></tr>
              <tr><td>Greek Moussaka</td><td>$750</td><td><span className="gap-text orange">-8%</span></td></tr>
            </tbody>
          </table>
        </div>
      </div>
    
    </DashboardLayout>
  );
}