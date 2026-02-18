"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const userController = require("../controller/authUser.controllers");
const express = require("express");
const router = express.Router();
router.post("/register", userController.registerUserController);
//# sourceMappingURL=useraurth.routes.js.map