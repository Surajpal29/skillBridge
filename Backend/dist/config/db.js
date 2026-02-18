"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose = require("mongoose");
function ConnectToDB() {
    mongoose.connect(process.env.MONGODB_URI).then(() => {
        console.log(`server is connect to the db`);
    }).catch(() => {
        console.log("Error connecting to DB");
        process.exit(1); //agar hamara server data base se connect nhi hota h toh hum yahi per server ko band kr denge
    });
}
module.exports = ConnectToDB;
//# sourceMappingURL=db.js.map