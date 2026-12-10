const Bill = require("../model/billingModel");

const addBill = async (req, res) => {
  try {
    const {
      vendorName,
      billNumber,
      billDate,
      amount,
      tax,
      categoryId,
      paymentMode,
      notes,
      fileUrl,
    } = req.body;

    const bill = await Bill.create({
      vendorName,
      billNumber,
      billDate,
      amount,
      tax,
      categoryId,
      paymentMode,
      notes,
      fileUrl,
    });

    return res
      .status(200)
      .json({ success: true, message: "Bill added successfully", data: bill });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: `Adding bill error ${error}` });
  }
};

const getBill = async (req, res) => {
  try {
    const bill = await Bill.find();
    return res.status(201).json({
      success: true,
      message: "fetched bill successfully",
      data: bill,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: `Bill getting error ${error}` });
  }
};

const getBillById = async (req, res) => {
  try {
    const Id = req.params.id;

    // console.log(Id);
    const bill = await Bill.findById(Id);

    if (!bill) {
      return res.status(404).json({ message: "Bill not found" });
    }
    return res.status(200).json({ data: bill });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const updateBill = async (req, res) => {
  try {
    const id = req.params.id;
    const updateBill = await Bill.findByIdAndUpdate(id, req.body, {
      new: true,
    });

    return res.status(200).json({ data: updateBill });
  } catch (error) {
    return res
      .status(500)
      .json({ message: `error while updating bills ${error}` });
  }
};

const deleteBill = async (req, res) => {
  try {
    const id = req.params.id;
    const deleteBills = await Bill.findByIdAndDelete(id);
    return res
      .status(201)
      .json({ success: true, message: "Bill deleted successfully" });
  } catch (error) {
    return res
      .status(500)
      .json({ message: `error while deleting Bills ${error}` });
  }
};

module.exports = { addBill, getBill, getBillById, updateBill ,deleteBill};
