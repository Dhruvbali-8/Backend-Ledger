// "dev": " npx nodemon server.js", // when the nodemon pckg is not installed
require("dotenv").config();
const express = require("express");
const cookieparser = require("cookie-parser");

const dbconnect = require("./config/db");
const authRouter = require("./routes/auth");
const accountRouter = require("./routes/account.router")
const app = express();

dbconnect();


app.use(express.json());
app.use(cookieparser());
app.use("/api/auth", authRouter);
app.use("/api/account", accountRouter);

module.exports = app;
