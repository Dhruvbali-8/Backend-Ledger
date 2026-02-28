const ledgerSchema = require("./ledger");
const mongoose = require("mongoose");

const accountSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Account must be associated with a user"],
      index: true,
    },
    status: {
      type: String,
      enum: {
        values: ["ACTIVE", "FROZEN", "CLOSED"],
        message: "status can be either active, frozen or closed",
      },
      default: "ACTIVE",
    },
    currency: {
      type: String,
      required: [true, "Currency is needed while creating account"],
      default: "INR",
    },
  },
  { timestamps: true },
);

accountSchema.methods.getBalance = async function () {
  const balanceData = await ledgerSchema.agregate([
    { $match: { Account: this._id } },
    {
      $group: {
        _id: null,
        totalDebit: {
          $sum: {
            $cond: [{ $eq: ["$type", "ACTIVE"] }, "$amount", 0],
          },
        },
        totalCredit: {
          $sum: {
            $cond: [{ $eq: ["$type", "CREDIT"] }, "$amount", 0],
          },
        },
      },
    },
    {
      $project :{
        _id:0,
        balance :{$subtract : ["$totalCredit" , "$totalDebit"]}
      }
    }
  ])

  if(balanceData.length === 0) return 0;

  return balanceData[0].balance;
};

accountSchema.index({ user: 1, status: 1 });

module.exports = mongoose.model("Account", accountSchema);
