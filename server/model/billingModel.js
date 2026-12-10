const mongoose = require("mongoose");

const billSchema = new mongoose.Schema(
  {
    vendorName: {
      type: String,
      required: true,
    },
    billNumber: {
      type: String,
      required: true,
    },
    billDate: {
      type: String,
      required: true,
    },
    amount: {
      type: String,
      required: true,
    },
    cgst: {
      type: String,
    },
    sgst: {
      type: String,
    },
    igst: {
      type: String,
    },
    categoryId: {
      type: String,
      required: true,
    },
    paymentMode: {
      type: String,
      required: true,
    },
    notes: {
      type: String,
    },
    fileUrl: {
      type: String,
    },
  },
  { timestamps: true },
);

const Bill = mongoose.model("Bill", billSchema);
module.exports = Bill;
