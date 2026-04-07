const express = require("express");
const router = express.Router();

const UserRoute = require("./UserRouter");

router.use("/users",UserRoute);
module.exports=router;