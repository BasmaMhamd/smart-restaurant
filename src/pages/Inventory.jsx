import DashboardLayout from "../layouts/DashboardLayout";
import { FaPlus, FaRegBell } from "react-icons/fa";


export default function Inventory() {
  const ingredients = [
    { name: "Chicken Breast", quantity: "4000g", expiry: "22.01.23", status: "OK", type: "success" },
    { name: "Cheese", quantity: "5980g", expiry: "27.12.23", status: "Low Stock", type: "warning" },
    { name: "Tomato", quantity: "2884g", expiry: "21.12.23", status: "OK", type: "success" },
    { name: "Lettuce", quantity: "7380g", expiry: "21.01.24", status: "OK", type: "success" },
    { name: "Butter", quantity: "7380g", expiry: "18.11.23", status: "OK", type: "success" },
    { name: "Salmon", quantity: "3784g", expiry: "22.12.23", status: "Expired", type: "danger" },
  ];

  return (
    <DashboardLayout>
      

      <div className="inventory-card">
        <h3>Ingredients</h3>
        <table className="inventory-table">
          <thead>
            <tr>
              <th>Ingredients</th>
              <th>Quantity</th>
              <th>Expiry Date</th>
              <th style={{ textAlign: 'center' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {ingredients.map((item, index) => (
              <tr key={index}>
                <td className="font-bold">{item.name}</td>
                <td>{item.quantity}</td>
                <td className="text-gray">{item.expiry}</td>
                <td style={{ textAlign: 'center' }}>
                  <span className={`status-pill ${item.type}`}>
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}