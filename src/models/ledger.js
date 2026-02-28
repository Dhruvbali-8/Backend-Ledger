const mongoose = require("mongoose");

const ledgerSchema = new mongoose.Schema(
  {
    account: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "account",
      immutable: true,
      index: true,
      required: [true, "Ledger must be associated with an Account!!"],
    },
    transaction: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "transaction",
      immutable: true,
      index: true,
      required: [true, "Ledger must be associated with an transaction!!"],
    },
    amount: {
        type:Number,
        immutable: true,
        required:[true,"Ledger must have an amount"],
    }, 
    type: {
        type:String,
         enum:{
            values:["CREDIT","DEBIT"],
            message :"Either DEBIT or CREDIT",
        },
        immutable:true,
        required:[true,"The type of ledger is important"]
    },
  },
  { timestamps: true },
);
 function preventLedgerModification(){
    throw new Error("The Ledger is Immutable and we can't modify it ")
 }
ledgerSchema.pre('findOneAndDelete',preventLedgerModification);
ledgerSchema.pre('findOneAndReplace',preventLedgerModification);
ledgerSchema.pre('findOneAndUpdate',preventLedgerModification);
ledgerSchema.pre('deleteMany',preventLedgerModification);
ledgerSchema.pre('deleteOne',preventLedgerModification);
ledgerSchema.pre('remove',preventLedgerModification);
ledgerSchema.pre('updateMany',preventLedgerModification);
ledgerSchema.pre('updateOne',preventLedgerModification);
 
const ledger = mongoose.model("ledger", ledgerSchema);
