import React from "react";
import "../style/report.css";
import { useState } from "react";

function Reports() {
    const [reportPeriod,setReportPeriod]= useState("")
  const reportData = {
    totalExpenses: 45250,
    totalBills: 48,
    monthlyExpense: 18200,
  };

  const categoryData = [
    {
      category: "Food",
      amount: 12500,
    },
    {
      category: "Shopping",
      amount: 9800,
    },
    {
      category: "Travel",
      amount: 7300,
    },
    {
      category: "Utilities",
      amount: 5650,
    },
  ];

  const recentBills = [
    {
      vendor: "Amazon",
      category: "Shopping",
      amount: 2499,
      date: "26 Jun 2026",
    },
    {
      vendor: "Swiggy",
      category: "Food",
      amount: 650,
      date: "25 Jun 2026",
    },
    {
      vendor: "Jio Recharge",
      category: "Utilities",
      amount: 399,
      date: "24 Jun 2026",
    },
  ];

  return (
    <div className="reports-container">
      <div className="reports-header">
        <div>
          <h1>Reports</h1>
          <p>Analyze spending and generate reports</p>
        </div>

        <div className="report-actions">
          <select
            className="report-filter"
            value={reportPeriod}
            onChange={(e) => setReportPeriod(e.target.value)}
          >
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="sixmonths">Last 6 Months</option>
            <option value="year">This Year</option>
          </select>

          <button className="export-btn">Export PDF</button>

          <button className="export-btn">Export Excel</button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="summary-grid">
        <div className="summary-card">
          <h4>Total Expenses</h4>
          <h2>₹{reportData.totalExpenses.toLocaleString()}</h2>
        </div>

        <div className="summary-card">
          <h4>Total Bills</h4>
          <h2>{reportData.totalBills}</h2>
        </div>

        <div className="summary-card">
          <h4>This Month</h4>
          <h2>₹{reportData.monthlyExpense.toLocaleString()}</h2>
        </div>
      </div>

      {/* Category Report */}
      <div className="report-card">
        <h2>Category Wise Spending</h2>

        {categoryData.map((item) => (
          <div className="category-row" key={item.category}>
            <span>{item.category}</span>

            <strong>₹{item.amount.toLocaleString()}</strong>
          </div>
        ))}
      </div>

      {/* Recent Bills */}
      <div className="report-card">
        <h2>Recent Transactions</h2>

        <table className="report-table">
          <thead>
            <tr>
              <th>Vendor</th>
              <th>Category</th>
              <th>Amount</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {recentBills.map((bill, index) => (
              <tr key={index}>
                <td>{bill.vendor}</td>
                <td>{bill.category}</td>
                <td>₹{bill.amount}</td>
                <td>{bill.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Reports;
