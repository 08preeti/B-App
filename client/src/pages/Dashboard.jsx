import React from "react";
import "../style/dashboard.css";

function Dashboard() {
  const recentBills = [
    {
      id: 1,
      vendor: "Amazon",
      category: "Shopping",
      amount: 2499,
      date: "26 Jun 2026",
    },
    {
      id: 2,
      vendor: "Jio Recharge",
      category: "Utilities",
      amount: 399,
      date: "25 Jun 2026",
    },
    {
      id: 3,
      vendor: "Swiggy",
      category: "Food",
      amount: 650,
      date: "24 Jun 2026",
    },
  ];

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div>
          <h1>Dashboard</h1>
          <p>Track your bills, budgets and expenses.</p>
        </div>

        <button className="add-bill-btn">+ Add Bill</button>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Bills</h3>
          <h2>152</h2>
        </div>

        <div className="stat-card">
          <h3>Total Expenses</h3>
          <h2>₹45,250</h2>
        </div>

        <div className="stat-card">
          <h3>Monthly Budget</h3>
          <h2>₹60,000</h2>
        </div>

        <div className="stat-card">
          <h3>Remaining Budget</h3>
          <h2>₹14,750</h2>
        </div>
      </div>

      {/* Main Grid */}
      <div className="dashboard-grid">
        {/* Recent Bills */}
        <div className="dashboard-card">
          <div className="card-header">
            <h2>Recent Bills</h2>
          </div>

          <table className="bill-table">
            <thead>
              <tr>
                <th>Vendor</th>
                <th>Category</th>
                <th>Amount</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {recentBills.map((bill) => (
                <tr key={bill.id}>
                  <td>{bill.vendor}</td>
                  <td>{bill.category}</td>
                  <td>₹{bill.amount}</td>
                  <td>{bill.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Category Summary */}
        <div className="dashboard-card">
          <div className="card-header">
            <h2>Expense Categories</h2>
          </div>

          <div className="category-list">
            <div className="category-item">
              <span>Food & Dining</span>
              <strong>₹12,500</strong>
            </div>

            <div className="category-item">
              <span>Shopping</span>
              <strong>₹8,750</strong>
            </div>

            <div className="category-item">
              <span>Utilities</span>
              <strong>₹5,200</strong>
            </div>

            <div className="category-item">
              <span>Travel</span>
              <strong>₹7,300</strong>
            </div>

            <div className="category-item">
              <span>Others</span>
              <strong>₹11,500</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="dashboard-card quick-actions">
        <h2>Quick Actions</h2>

        <div className="actions-grid">
          <button>Add New Bill</button>
          <button>Manage Budget</button>
          <button>Generate Report</button>
          <button>Export Data</button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
