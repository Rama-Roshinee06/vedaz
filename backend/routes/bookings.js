const express = require("express");
const router = express.Router();
const bookingController = require("../controllers/bookingController");
const { validateBooking } = require("../middleware/validation");

router.post("/", validateBooking, bookingController.createBooking);
router.get("/", bookingController.getBookingsByEmail);

module.exports = router;
