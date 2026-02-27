const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema(
  {
    fromAccount: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "account",
      required: [true, "From Account is mandatory to make a transaction"],
      index: true,
    },
    toAccount: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "account",
      required: [true, "To Account is mandatory to make a transaction"],
      index: true,
    },
    amount: {
      type: Number,
      min: [0, "amount can never be negative"],
      required: [true, "Amount is needed to initiate a transaction"],
    },
    status: {
      type: String,
      enum: {
        values: ["PENDING", "COMPLETED", "INCOMPLETED", "REVERSED"],
      },
      default: "PENDING",
      required: [true, "The status is important"],
    },
    idempotencyKey: {
      type: String,
      index: true,
      unique: true,
      required: [true, "The idempotency Key is Must"],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("transaction",transactionSchema);
