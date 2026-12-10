import React, { useState } from "react";
import "../style/bill.css";
import AddBillModal from "../components/AddBillModal";

function Bills() {
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const [bills] = useState([
    {
      id: 1,
      vendor: "Amazon",
      category: "Shopping",
      amount: 2499,
      paymentMode: "UPI",
      date: "26 Jun 2026",
      status: "Paid",
    },
    {
      id: 2,
      vendor: "Jio Recharge",
      category: "Utilities",
      amount: 399,
      paymentMode: "Card",
      date: "25 Jun 2026",
      status: "Paid",
    },
    {
      id: 3,
      vendor: "Swiggy",
      category: "Food",
      amount: 650,
      paymentMode: "Cash",
      date: "24 Jun 2026",
      status: "Pending",
    },
    {
      id: 4,
      vendor: "Zomato",
      category: "Food",
      amount: 899,
      paymentMode: "UPI",
      date: "22 Jun 2026",
      status: "Paid",
    },
  ]);

  const filteredBills = bills.filter((bill) => {
    const matchesSearch = bill.vendor
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All"
        ? true
        : bill.category === category;

    return matchesSearch && matchesCategory;
  });

  const totalAmount = bills.reduce(
    (sum, bill) => sum + bill.amount,
    0
  );

  const pendingBills = bills.filter(
    (bill) => bill.status === "Pending"
  ).length;

  return (
    <div className="bills-container">
      {/* Header */}

      <div className="bills-header">
        <div>
          <h1>Bills Management</h1>
          <p>
            Manage and track all your bills in one place.
          </p>
        </div>

        <button
          className="add-bill-btn"
          onClick={() => setShowModal(true)}
        >
          + Add Bill
        </button>
      </div>

      {/* Summary Cards */}

      <div className="bill-stats">
        <div className="stat-card">
          <h3>{bills.length}</h3>
          <p>Total Bills</p>
        </div>

        <div className="stat-card">
          <h3>₹{totalAmount.toLocaleString()}</h3>
          <p>Total Expenses</p>
        </div>

        <div className="stat-card">
          <h3>{pendingBills}</h3>
          <p>Pending Bills</p>
        </div>
      </div>

      {/* Filters */}

      <div className="filter-section">
        <input
          type="text"
          placeholder="Search by vendor..."
          className="search-input"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <select
          className="filter-select"
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
        >
          <option value="All">
            All Categories
          </option>
          <option value="Food">Food</option>
          <option value="Shopping">
            Shopping
          </option>
          <option value="Utilities">
            Utilities
          </option>
          <option value="Travel">
            Travel
          </option>
        </select>
      </div>

      {/* Table */}

      <div className="table-card">
        <table className="bills-table">
          <thead>
            <tr>
              <th>Vendor</th>
              <th>Category</th>
              <th>Amount</th>
              <th>Payment Mode</th>
              <th>Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredBills.length > 0 ? (
              filteredBills.map((bill) => (
                <tr key={bill.id}>
                  <td>{bill.vendor}</td>

                  <td>{bill.category}</td>

                  <td>
                    ₹{bill.amount.toLocaleString()}
                  </td>

                  <td>{bill.paymentMode}</td>

                  <td>{bill.date}</td>

                  <td>
                    <span
                      className={
                        bill.status === "Paid"
                          ? "status paid"
                          : "status pending"
                      }
                    >
                      {bill.status}
                    </span>
                  </td>

                  <td>
                    <button className="edit-btn">
                      Edit
                    </button>

                    <button className="delete-btn">
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="7"
                  style={{
                    textAlign: "center",
                    padding: "30px",
                  }}
                >
                  No bills found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Add Bill Modal */}

      <AddBillModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
      />
    </div>
  );
}

export default Bills;