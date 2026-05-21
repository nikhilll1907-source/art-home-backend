const express = require("express");

const router = express.Router();
const admin=require('../controllers/admin.controllers.js');


router.post("/login",admin.adminlogin)
router.post("/logout",admin.adminlogout);

module.exports = router;
