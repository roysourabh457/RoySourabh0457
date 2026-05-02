const mongoose = require("mongoose");

mongoose.connect(process.env.mongo_url)

const db = mongoose.connection;

db.on("connected", () => {
    console.log("Moongo DB Connectin Successfull");
})

db.on("error", () => {
    console.log("Moongo DB Connectin Failed");
})