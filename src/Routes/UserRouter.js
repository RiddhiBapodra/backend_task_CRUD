const express = require("express");
const router = express.Router();

const UserController = require("../Controller/UserController");
const usercontroller = new UserController();

router.post("/register",usercontroller.addUser);
router.get("/list",usercontroller.getAllUser);
router.get("/:id",usercontroller.getUserById);
router.put("/:id",usercontroller.updateUserById);
router.delete("/:id",usercontroller.deleteUserById)
router.post("/login",usercontroller.login)
router.post("/filter",usercontroller.getUserByFilter)


module.exports = router;