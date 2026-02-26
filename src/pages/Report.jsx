import DashboardLayout from "../layouts/DashboardLayout";
import { FaFileDownload, FaPrint, FaFilter } from 'react-icons/fa';
export default function Report() {
   const reportData = [
    { id: "#1024", date: "2024-05-01", items: "3x Burger, 1x Cola", total: "450 EGP", status: "Completed" },
    { id: "#1025", date: "2024-05-01", items: "2x Pizza", total: "320 EGP", status: "Completed" },
    { id: "#1026", date: "2024-05-02", items: "1x Steak", total: "550 EGP", status: "Refunded" },
    { id: "#1027", date: "2024-05-02", items: "4x Pasta, 2x Juice", total: "890 EGP", status: "Completed" },
  ];

  return (
    <DashboardLayout>
     
 
 
    <div className="reports-container">
      <div className="reports-header">
        <div>
          <h2 className="page-title">Sales Reports</h2>
          <p className="subtitle">Detailed overview of your restaurant's financial performance.</p>
        </div>
        <div className="report-actions">
          <button className="btn-outline"><FaFilter /> Filter</button>
          <button className="btn-outline"><FaPrint /> Print</button>
          <button className="btn-primary"><FaFileDownload /> Export PDF</button>
        </div>
      </div>

      {/* ملخص سريع (Summary Cards) */}
      <div className="summary-grid">
        <div className="summary-item">
          <span className="label">Total Revenue</span>
          <span className="value">22,000 EGP</span>
        </div>
        <div className="summary-item">
          <span className="label">Total Orders</span>
          <span className="value">145</span>
        </div>
        <div className="summary-item">
          <span className="label">Avg. Order Value</span>
          <span className="value">152 EGP</span>
        </div>
        <div className="summary-item">
          <span className="label">Net Profit</span>
          <span className="value green">+ 8,400 EGP</span>
        </div>
      </div>

      {/* جدول البيانات التفصيلي */}
      <div className="report-table-card">
        <h3>Recent Transactions</h3>
        <table className="styled-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Date</th>
              <th>Items</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {reportData.map((row) => (
              <tr key={row.id}>
                <td><strong>{row.id}</strong></td>
                <td>{row.date}</td>
                <td>{row.items}</td>
                <td>{row.total}</td>
                <td>
                  <span className={`status-tag ${row.status.toLowerCase()}`}>
                    {row.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
 

    </DashboardLayout>
  );
}