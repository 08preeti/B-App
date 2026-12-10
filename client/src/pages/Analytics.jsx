import React, { useState } from "react";
import "../style/analytics.css";

function Analytics() {
  const [period, setPeriod] = useState("month");

  const analytics = {
    totalSpent: 45250,
    avgPerBill: 942,
    highestCategory: "Food",
    budgetUsage: 78,
  };

  const categoryData = [
    {
      category: "Food",
      amount: 12500,
      percentage: 35,
    },
    {
      category: "Shopping",
      amount: 9800,
      percentage: 28,
    },
    {
      category: "Travel",
      amount: 7300,
      percentage: 20,
    },
    {
      category: "Utilities",
      amount: 5650,
      percentage: 17,
    },
  ];

  return (
    <div className="analytics-container">
      <div className="analytics-header">
        <div>
          <h1>Analytics</h1>
          <p>Track spending patterns and financial insights</p>
        </div>

        <select
          className="analytics-filter"
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
        >
          <option value="week">This Week</option>
          <option value="month">This Month</option>
          <option value="sixmonths">Last 6 Months</option>
          <option value="year">This Year</option>
        </select>
      </div>

      {/* KPI Cards */}

      <div className="analytics-grid">
        <div className="analytics-card">
          <h4>Total Spending</h4>
          <h2>₹{analytics.totalSpent.toLocaleString()}</h2>
        </div>

        <div className="analytics-card">
          <h4>Average Bill</h4>
          <h2>₹{analytics.avgPerBill}</h2>
        </div>

        <div className="analytics-card">
          <h4>Top Category</h4>
          <h2>{analytics.highestCategory}</h2>
        </div>

        <div className="analytics-card">
          <h4>Budget Usage</h4>
          <h2>{analytics.budgetUsage}%</h2>
        </div>
      </div>

      {/* Spending Breakdown */}

      <div className="analytics-section">
        <h2>Category Spending Analysis</h2>

        {categoryData.map((item) => (
          <div
            className="category-analytics"
            key={item.category}
          >
            <div className="category-header">
              <span>{item.category}</span>
              <span>₹{item.amount.toLocaleString()}</span>
            </div>

            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: `${item.percentage}%`,
                }}
              ></div>
            </div>

            <small>{item.percentage}% of spending</small>
          </div>
        ))}
      </div>

      {/* Insights */}

      <div className="analytics-section">
        <h2>Financial Insights</h2>

        <div className="insight-card">
          📈 Spending increased by 12% compared to last month.
        </div>

        <div className="insight-card">
          🍔 Food category accounts for the highest spending.
        </div>

        <div className="insight-card">
          💰 You have utilized 78% of your budget.
        </div>

        <div className="insight-card">
          🎯 Remaining budget can cover approximately 14 more average bills.
        </div>
      </div>
    </div>
  );
}

export default Analytics;