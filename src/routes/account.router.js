const express = require("express")
const authMiddleware = require("../middlewares/auth.middleware")
const router = express.Router();
const createAccount = require("../controllers/account.control")

router.post("/create",authMiddleware.authMiddleware,createAccount.createAccount);

module.exports = router;