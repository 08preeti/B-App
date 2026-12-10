const express = require("express");
const {
  addBill,
  getBill,
  getBillById,
  updateBill,
  deleteBill,
} = require("../controller/billingController");
const router = express.Router();

router.post("/add-bill", addBill);
router.get("/get-bill", getBill);
router.get("/get-bill-by-id/:id", getBillById);
router.put("/update-bill/:id", updateBill);
router.delete("/delete-bill/:id", deleteBill);

module.exports = router;
