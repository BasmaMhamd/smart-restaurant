import DashboardLayout from "../layouts/DashboardLayout";
import { FaLightbulb, FaArrowUp, FaArrowDown, FaExclamationTriangle } from 'react-icons/fa';

export default function Recommendation() {
  const recommendations = [
    {
      id: 1,
      title: "Menu Optimization",
      desc: "Based on last week's sales, your 'Classic Burger' is a best-seller. Consider increasing its price by 5%.",
      impact: "+ EGP 1,200/mo",
      type: "profit"
    },
    {
      id: 2,
      title: "Waste Prevention",
      desc: "Stock levels for 'Tomatoes' are high, and expiration is in 2 days. Use them for a 'Special Tomato Soup' today.",
      impact: "- 15% Waste",
      type: "waste"
    },
    {
      id: 3,
      title: "Stock Alert",
      desc: "Chicken stock is running low and demand is predicted to rise this Friday. Order 15kg more.",
      impact: "High Demand",
      type: "alert"
    }
  ];
  return (
    <DashboardLayout>
    


  

    <div className="recommend-container">
      <div className="section-header">
        <h2 className="page-title">AI Smart Recommendations</h2>
        <p className="subtitle">Data-driven insights to improve your restaurant performance.</p>
      </div>

      <div className="recommend-grid">
        {recommendations.map((rec) => (
          <div key={rec.id} className={`recommend-card ${rec.type}`}>
            <div className="rec-icon">
              {rec.type === 'profit' && <FaArrowUp />}
              {rec.type === 'waste' && <FaArrowDown />}
              {rec.type === 'alert' && <FaExclamationTriangle />}
            </div>
            <div className="rec-content">
              <h3>{rec.title}</h3>
              <p>{rec.desc}</p>
              <div className="rec-footer">
                <span className="impact-label">Estimated Impact:</span>
                <span className="impact-value">{rec.impact}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="ai-status-card">
        <FaLightbulb className="bulb-icon" />
        <div>
          <h4>Did you know?</h4>
          <p>Most of your customers order 'French Fries' with 'Burgers'. Try creating a 'Combo Meal' to increase average order value by 12%.</p>
        </div>
      </div>
    </div>
 



    </DashboardLayout>
  );
}