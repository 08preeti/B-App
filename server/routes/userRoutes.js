const express = require("express");
const {
  createUser,
  getUserById,
  updateUser,
  deleteUser,
} = require("../controller/userController");
const router = express.Router();

router.post("/create-user", createUser);
router.get("/get-user-by-id/:id", getUserById);
router.put("/update-user-by-id/:id", updateUser);
router.delete("/delete-user-by-id/:id", deleteUser);
module.exports = router;
