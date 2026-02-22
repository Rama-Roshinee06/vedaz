const Booking = require("../models/Booking");
const Expert = require("../models/Expert");

exports.createBooking = async (req, res) => {
  try {
    const { expertId, userName, userEmail, userPhone, bookingDate, timeSlot } = req.body;
    
    const expert = await Expert.findById(expertId);
    if (!expert) {
      return res.status(404).json({ error: "Expert not found" });
    }
    
    const booking = new Booking({
      expertId,
      userName,
      userEmail,
      userPhone,
      bookingDate,
      timeSlot
    });
    
    await booking.save();
    
    const populatedBooking = await Booking.findById(booking._id).populate("expertId");
    
    req.io.emit("slot_booked", {
      expertId,
      bookingDate,
      timeSlot
    });
    
    res.status(201).json({
      message: "Booking created successfully",
      booking: populatedBooking
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ error: "This slot has already been booked." });
    }
    res.status(500).json({ error: error.message });
  }
};

exports.getBookingsByEmail = async (req, res) => {
  try {
    const email = req.query.email;
    
    if (!email) {
      return res.status(400).json({ error: "Email is required" });
    }
    
    const bookings = await Booking.find({ userEmail: email })
      .populate("expertId")
      .sort({ createdAt: -1 });
    
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
