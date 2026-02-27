const mongoose = require("mongoose");

const dbconnect = async () => {
  try {
    const connect = await mongoose.connect(process.env.CONNECTION_URI);
    console.log(
      `The Db is connected with Host Name : ${connect.connection.name} and Host is ${connect.connection.host}`,
    );
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
};

module.exports = dbconnect;