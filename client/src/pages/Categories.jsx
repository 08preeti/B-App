import React, { useState } from "react";
import "../style/categories.css";

function Categories() {
  const bills = [
    {
      id: 1,
      vendor: "Swiggy",
      category: "Food",
      amount: 650,
      date: "25 Jun 2026",
    },
    {
      id: 2,
      vendor: "Zomato",
      category: "Food",
      amount: 450,
      date: "24 Jun 2026",
    },
    {
      id: 3,
      vendor: "Amazon",
      category: "Shopping",
      amount: 2499,
      date: "22 Jun 2026",
    },
    {
      id: 4,
      vendor: "Flipkart",
      category: "Shopping",
      amount: 1499,
      date: "20 Jun 2026",
    },
    {
      id: 5,
      vendor: "Jio Recharge",
      category: "Utilities",
      amount: 399,
      date: "18 Jun 2026",
    },
  ];

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const categories = [
    "All",
    ...new Set(bills.map((bill) => bill.category)),
  ];

  const filteredBills = bills.filter((bill) => {
    const matchesSearch = bill.vendor
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All"
        ? true
        : bill.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="categories-container">
      <div className="categories-header">
        <h1>Category Bills</h1>
        <p>Filter bills by category</p>
      </div>

      <div className="filters">
        <input
          type="text"
          placeholder="Search vendor..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="search-input"
        />

        <select
          value={selectedCategory}
          onChange={(e) =>
            setSelectedCategory(e.target.value)
          }
          className="category-select"
        >
          {categories.map((category) => (
            <option
              key={category}
              value={category}
            >
              {category}
            </option>
          ))}
        </select>
      </div>

      <div className="bills-table-card">
        <table className="bills-table">
          <thead>
            <tr>
              <th>Vendor</th>
              <th>Category</th>
              <th>Amount</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {filteredBills.map((bill) => (
              <tr key={bill.id}>
                <td>{bill.vendor}</td>
                <td>{bill.category}</td>
                <td>₹{bill.amount}</td>
                <td>{bill.date}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredBills.length === 0 && (
          <div className="empty-state">
            No bills found.
          </div>
        )}
      </div>
    </div>
  );
}

export default Categories;