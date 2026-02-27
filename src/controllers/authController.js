const User = require("../models/userSchema");
const jwt = require("jsonwebtoken");
const emailService = require("../services/email.service")

const register = async (req, res) => {
  try {
    const { email, name, password } = req.body;
    // const isMatch = await user.findOne({email:email})
    // if(isMatch){
    //     return res.status(422).json({
    //         message:"The user is Already existed with same Email",
    //         status:"Failed"
    //     })
    // }

    // instead of this let Mongodb check the duplicate
    const user = await User.create({ email, name, password });
    const token = jwt.sign({userId : user._id} ,
         process.env.JWT_SECRET_KEY,{expiresIn: "3d"});
    res.cookie("token", token,{
        httpOnly : true,
        secure : false,
     });
    res.status(201).json({
      message: "User Created",
      userId: user._id,
      token,
    });
//    await emailService.sendRegistrationMail(user.email,user.name);
 
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({
        message: "The User Already existed!",
        status: "Failed",
      });
    }
    console.log(err.message);
    return res.status(500).json({ message: err.message });
  }
};
/**
 * - /api/auth/login
 * - POST req with email, password to secure info transfer in body not in url
 *
 *
 */
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    //   Important step
    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return res.status(400).json({
        message: "Email is Invalid or not registered",
        status: "Failed",
      });
    }

    const isMatched = await user.comparePassword(password);
    if (!isMatched) {
      return res.status(400).json({
        message: "Password! Invalid",
        status : "Failed",
      });
    }
   
     const token = jwt.sign({userId : user._id} , process.env.JWT_SECRET_KEY,{expiresIn : "3d"});

     res.cookie("token",token,{
        httpOnly : true,
        secure : false,
     });
     return res.status(200).json({
        message:"User Login",
        userId : user._id,
        token

     })

  } catch (err) {
    console.log(err);
    return res.status(500).json({
      message: "Server Side Error",
      status: "Failed",
    });
  }
};

module.exports = { login, register };
