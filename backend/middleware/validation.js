const { body, validationResult } = require("express-validator");

const validateBooking = [
  body("expertId").notEmpty().withMessage("Expert ID is required"),
  body("userName").notEmpty().withMessage("User name is required"),
  body("userEmail").isEmail().withMessage("Valid email is required"),
  body("userPhone").matches(/^\d{10}$/).withMessage("Phone must be 10 digits"),
  body("bookingDate").notEmpty().withMessage("Booking date is required"),
  body("timeSlot").notEmpty().withMessage("Time slot is required"),
  
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

module.exports = { validateBooking };
