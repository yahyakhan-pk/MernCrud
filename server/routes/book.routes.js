const express = require('express');
const {handleBookStoreController, handleBookListController, handleBookDeleteController, handleBookUpdateController} = require("../controller/book.controller")

const router = express.Router();

router.post("/addbook", handleBookStoreController)
router.get("/booklists", handleBookListController)
router.post("/deletedbook", handleBookDeleteController)
router.put("/updatedbook", handleBookUpdateController)

module.exports = router