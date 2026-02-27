const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const user = new mongoose.Schema(
  {
    email: {
      type: String,
      trim: true,
      lowercase: true,
      unique: [true, "Email is already exist!"],
      required: [true, "Email is required!"],
      // match: [
      //   /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/,
      //   "Email format is invalid!",
      // ],
    },
    name: {
      type: String,
      required: [true, "Name of User is must to create an account"],
    },
    password: {
      type: String,
      required: [true, "password is required"],
      minlength: [6, "length of password should be atleast 6"],
      select: false,
    },
  },
  {
    timestamps: true,
  },
);
user.pre("save", async function (next){
  if (!this.isModified("password")) {
    return next();
  }
  const hash = await bcrypt.hash(this.password, 10);
  this.password = hash;
  // return next();
});

user.methods.comparePassword = function(password) {
    return bcrypt.compare(password, this.password);
};
 
module.exports = mongoose.model("User", user);
