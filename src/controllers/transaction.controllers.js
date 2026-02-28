const transactionModel = require("../models/transaction");
const ledgerModel = require("../models/ledger");
const accountModel = require("../models/account.model");
const email = require("../services/email.service");
const mongoose = require("mongoose");

/**
 *  THE 10-STEP TRANSFER FLOW:
 * 1. Validate request
 * 2. Validate idempotency key
 * 3. Check account status
 * 4. Derive sender balance from ledger
 * 5. Create transaction (PENDING)
 * 6. Create DEBIT ledger entry
 * 7. Create CREDIT ledger entry
 * 8. Mark transaction COMPLETED
 * 9. Commit MongoDB session
 * 10. Send email notification
 */

const createTransaction = async (req, res) => {
  const { fromAccount, toAccount, amount, idempotencyKey } = req.body;

  /**
   * 1. Validate request
   */
  if (!fromAccount || !toAccount || !amount || !idempotencyKey) {
    return res.status(400).json({
      message: "fromAccount,toAccount,amount,idempotencyKey all are required",
    });
  }

  const fromUserAccount = await accountModel.findOne({ _id: fromAccount });

  const toUserAccount = await accountModel.findOne({ _id: toAccount });

  if (!fromUserAccount || !toUserAccount) {
    return res.status(400).json({
      message: "Invalid account of from or to user",
    });
  }

  /**
   *  2. Validate idempotency key
   */

  const isTransactionExist = await transactionModel.findOne({
    idempotencyKey: idempotencyKey,
  });

  if (isTransactionExist) {
    if (isTransactionExist.status === "COMPLETED") {
      return res.status(200).josn({
        message: "The Transaction is Completed!",
        status: "Succes",
      });
    }
    if (isTransactionExist.status === "PENDING") {
      return res.status(200).josn({
        message: "The Transaction is underprocessing!",
      });
    }
    if (isTransactionExist.status === "FAILED") {
      return res.status(500).josn({
        message: "The Transaction is FAILED, please try again after some time!",
        status: "Failed",
      });
    }
    if (isTransactionExist.status === "REVERSED") {
      return res.status(500).josn({
        message: "The Transaction is REVERSED, Try Again Later!",
      });
    }

    /**
     * 3. Check account status
     */

    if (
      fromUserAccount.status !== "ACTIVE" ||
      toUserAccount.status !== "ACTIVE"
    ) {
      return res.status(400).json({
        message: "Either one or both user is Not Active",
      });
    }

    /**
     * 4. Derive sender balance from ledger
     */
  }
};

module.exports = {
  createTransaction,
};
