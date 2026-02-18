"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express = require("express");
const authUser = require("../src/routes/useraurth.routes");
const app = express();
app.use(express.json());
app.use(".api/auth", authUser);
module.exports = app;
//# sourceMappingURL=app.js.map