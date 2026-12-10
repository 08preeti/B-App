import React, { useState } from "react";
import "../style/support.css";

function Support() {
  const [message, setMessage] = useState("");

  const faqs = [
    {
      question: "How do I add a bill?",
      answer:
        "Go to Bills page and click on Add Bill to create a new expense record.",
    },
    {
      question: "How do I create a budget?",
      answer:
        "Navigate to Budgets and click Add Budget to set spending limits.",
    },
    {
      question: "Can I export reports?",
      answer:
        "Yes, reports can be exported as PDF or Excel from the Reports page.",
    },
    {
      question: "How do I update my profile?",
      answer:
        "Visit Settings and update your personal information.",
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Support request submitted successfully!");
    setMessage("");
  };

  return (
    <div className="support-container">
      <div className="support-header">
        <h1>Support Center</h1>
        <p>
          Need help? Find answers or contact our support team.
        </p>
      </div>

      {/* Search */}
      <div className="support-search">
        <input
          type="text"
          placeholder="Search help articles..."
        />
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <div className="action-card">
          <h3>Add Bills</h3>
          <p>Learn how to manage bills.</p>
        </div>

        <div className="action-card">
          <h3>Manage Budgets</h3>
          <p>Set and track spending limits.</p>
        </div>

        <div className="action-card">
          <h3>Generate Reports</h3>
          <p>View and export financial reports.</p>
        </div>
      </div>

      {/* FAQ */}
      <div className="support-section">
        <h2>Frequently Asked Questions</h2>

        {faqs.map((faq, index) => (
          <div key={index} className="faq-card">
            <h4>{faq.question}</h4>
            <p>{faq.answer}</p>
          </div>
        ))}
      </div>

      {/* Contact Form */}
      <div className="support-section">
        <h2>Contact Support</h2>

        <form
          className="support-form"
          onSubmit={handleSubmit}
        >
          <input
            type="text"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            required
          />

          <textarea
            rows="5"
            placeholder="Describe your issue..."
            value={message}
            onChange={(e) =>
              setMessage(e.target.value)
            }
            required
          ></textarea>

          <button type="submit">
            Submit Request
          </button>
        </form>
      </div>

      {/* Contact Info */}
      <div className="support-contact">
        <h2>Contact Information</h2>

        <p>📧 support@bapp.com</p>
        <p>📞 +91 98765 43210</p>
        <p>🕒 Mon - Sat | 9 AM - 6 PM</p>
      </div>
    </div>
  );
}

export default Support;