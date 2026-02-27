const accountModel = require("../models/account.model");

const createAccount =async (req, res) => {
  try {
    const user = req.user;
    const account =await accountModel.create({ user: user._id });

    return res.status(201).json({
      account,
    });
  } catch (err) {
    return res.status(400).json({
      message: "Error from account side while creating the account",
      status: "Failed",
    });
  }
};

module.exports = {
  createAccount,
};
