const express = require("express");
const router = express.Router();
const { testUserController } = require("../Controller/testcontroller");
router.get("/test-user", testUserController);
module.exports = router;
