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
        type:String,
      enum: {
        values: ["ACTIVE", "FROZEN", "CLOSED"],
        message: "status can be either active, frozen or closed",
      },
      default : "ACTIVE",
    },
    currency: {
      type: String,
      required : [true,"Currency is needed while creating account"],
      default: "INR",
    },
  },
  { timestamps: true }
);

accountSchema.index({user:1,status:1})

module.exports = mongoose.model("Account",accountSchema);