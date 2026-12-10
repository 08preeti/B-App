const User = require("../model/userModel");
const bcrypt = require("bcrypt");
const createUser = async (req, res) => {
  try {
    const { name, email, password, mobile, monthlyIncome } = req.body;

    const exsting = await User.findOne({
      $or: [{ email }, { name }],
    });

    if (exsting) {
      return res
        .status(400)
        .json({ message: "Email or username already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    console.log(hashedPassword);
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      mobile,
      monthlyIncome,
    });

    return res.status(200).json({
      success: true,
      message: "User created successfully",
      data: user,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: `Error while creating user ${error}` });
  }
};

const getUserById = async (req, res) => {
  try {
    const id = req.params.id;
    const user = await User.findById(id);
    return res.status(200).json({
      success: true,
      name: user.name,
      email: user.email,
      mobile: user.mobile,
      monthlyIncome: user.monthlyIncome,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: `error while getting user by id ${error}`,
    });
  }
};

const updateUser = async (req, res) => {
  try {
    const id = req.params.id;
    const user = await User.findByIdAndUpdate(id, req.body, { new: true });
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    return res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: user,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: `error while updating user ${error}` });
  }
};

const deleteUser = async (req, res) => {
  try {
    const id = req.params.id;
    const deletedUser = await User.findByIdAndDelete(id);
    return res.status(200).json({
      success: true,
      message: "User deleted successfully",
      data: deleteUser,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: `error while deleting user ${error}` });
  }
};
module.exports = { createUser, getUserById, updateUser ,deleteUser};
