import React, { useState } from "react";
import axios from "axios";
import "../style/addbill.css";

function AddBillModal({ isOpen, onClose }) {
  const [billData, setBillData] = useState({
    vendor: "",
    amount: "",
    date: "",
    category: "",
    paymentMode: "",
    notes: "",
  });

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setBillData({
      ...billData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];

    if (!selectedFile) return;

    setFile(selectedFile);

    if (selectedFile.type.startsWith("image/")) {
      setPreview(URL.createObjectURL(selectedFile));
    } else {
      setPreview("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("vendor", billData.vendor);
      formData.append("amount", billData.amount);
      formData.append("date", billData.date);
      formData.append("category", billData.category);
      formData.append("paymentMode", billData.paymentMode);
      formData.append("notes", billData.notes);

      if (file) {
        formData.append("billImage", file);
      }

      const response = await axios.post(
        "http://localhost:5000/api/bill/add",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log(response.data);

      alert("Bill Added Successfully");

      setBillData({
        vendor: "",
        amount: "",
        date: "",
        category: "",
        paymentMode: "",
        notes: "",
      });

      setFile(null);
      setPreview("");

      onClose();
    } catch (error) {
      console.error(error);
      alert("Failed to add bill");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="add-bill-modal">
        <div className="modal-header">
          <h2>Add New Bill</h2>

          <button
            className="close-btn"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Upload Section */}

          <div className="upload-box">
            <input
              type="file"
              accept=".jpg,.jpeg,.png,.pdf"
              onChange={handleFileChange}
            />

            <p>Upload Bill Image or PDF</p>

            {file && (
              <div style={{ marginTop: "10px" }}>
                <strong>{file.name}</strong>
              </div>
            )}

            {preview && (
              <img
                src={preview}
                alt="Preview"
                style={{
                  width: "150px",
                  marginTop: "15px",
                  borderRadius: "10px",
                }}
              />
            )}
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label>Vendor Name</label>

              <input
                type="text"
                name="vendor"
                value={billData.vendor}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Amount</label>

              <input
                type="number"
                name="amount"
                value={billData.amount}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Bill Date</label>

              <input
                type="date"
                name="date"
                value={billData.date}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Category</label>

              <select
                name="category"
                value={billData.category}
                onChange={handleChange}
                required
              >
                <option value="">
                  Select Category
                </option>

                <option value="Food">Food</option>
                <option value="Shopping">
                  Shopping
                </option>
                <option value="Travel">
                  Travel
                </option>
                <option value="Utilities">
                  Utilities
                </option>
              </select>
            </div>

            <div className="form-group">
              <label>Payment Mode</label>

              <select
                name="paymentMode"
                value={billData.paymentMode}
                onChange={handleChange}
                required
              >
                <option value="">
                  Select Payment Mode
                </option>

                <option value="Cash">
                  Cash
                </option>
                <option value="UPI">
                  UPI
                </option>
                <option value="Credit Card">
                  Credit Card
                </option>
                <option value="Debit Card">
                  Debit Card
                </option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Notes</label>

            <textarea
              rows="4"
              name="notes"
              value={billData.notes}
              onChange={handleChange}
            />
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="cancel-btn"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="save-btn"
              disabled={loading}
            >
              {loading
                ? "Uploading..."
                : "Save Bill"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddBillModal;