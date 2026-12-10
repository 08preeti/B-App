import React, { useState } from "react";
import "../style/budget.css";

function Budget() {
  const [budgets] = useState([
    {
      id: 1,
      category: "Food",
      budget: 10000,
      spent: 6500,
    },
    {
      id: 2,
      category: "Shopping",
      budget: 15000,
      spent: 11200,
    },
    {
      id: 3,
      category: "Travel",
      budget: 8000,
      spent: 3200,
    },
    {
      id: 4,
      category: "Utilities",
      budget: 5000,
      spent: 4100,
    },
  ]);

  const totalBudget = budgets.reduce(
    (sum, item) => sum + item.budget,
    0
  );

  const totalSpent = budgets.reduce(
    (sum, item) => sum + item.spent,
    0
  );

  const remaining = totalBudget - totalSpent;

  return (
    <div className="budget-container">
      <div className="budget-header">
        <div>
          <h1>Budget Management</h1>
          <p>Track and control your monthly spending.</p>
        </div>

        <button className="add-budget-btn">
          + Add Budget
        </button>
      </div>

      {/* Summary Cards */}
      <div className="budget-summary">
        <div className="summary-card">
          <h3>Total Budget</h3>
          <h2>₹{totalBudget.toLocaleString()}</h2>
        </div>

        <div className="summary-card">
          <h3>Total Spent</h3>
          <h2>₹{totalSpent.toLocaleString()}</h2>
        </div>

        <div className="summary-card">
          <h3>Remaining</h3>
          <h2>₹{remaining.toLocaleString()}</h2>
        </div>
      </div>

      {/* Budget Cards */}
      <div className="budget-grid">
        {budgets.map((item) => {
          const percentage = (
            (item.spent / item.budget) *
            100
          ).toFixed(0);

          return (
            <div
              key={item.id}
              className="budget-card"
            >
              <div className="budget-card-header">
                <h3>{item.category}</h3>

                <span>{percentage}%</span>
              </div>

              <p>
                ₹{item.spent.toLocaleString()} spent
                of ₹{item.budget.toLocaleString()}
              </p>

              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{
                    width: `${percentage}%`,
                  }}
                ></div>
              </div>

              <div className="budget-actions">
                <button className="edit-btn">
                  Edit
                </button>

                <button className="delete-btn">
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Budget;