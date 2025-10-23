const asyncHandler = require("express-async-handler");
const User = require('../models/User');
const Hotel = require('../models/Hotel');
const Booking = require('../models/Booking');

// Helper function to get all bookings from all users
const getAllBookings = (users) => {
    return users.flatMap((user) => user.bookings || []);
};

// Search bookings
const searchBookings = asyncHandler(async (req, res) => {
    const users = readUsersData();
    const { query } = req.body;

    const bookings = getAllBookings(users);
    const filteredBookings = bookings.filter((booking) => {
        return Object.keys(query).every((key) => booking[key] === query[key]);
    });

    res.json(filteredBookings);
});

// Get all bookings
const getBookings = asyncHandler(async (req, res) => {
    const { email } = req.body;
    
    // Find the user
    const user = await User.findOne({ email });
    if (!user) {
        res.status(404);
        throw new Error("User not found");
    }

    // Find all bookings for the user, populate hotel details
    const bookings = await Booking.find({ user: user._id }).populate('hotel');
    console.log(bookings);
    // Render bookings view
    res.status(200).json(bookings);
});

// Get a specific booking
const getBooking = asyncHandler(async (req, res) => {
    const users = readUsersData();
    const { email } = req.body;
    const user = users.find((user) => user.email === email);
    if (!user) {
        res.status(404);
        throw new Error("User not found");
    }
    const { id } = req.params;
    const booking = user.bookings.find((booking) => booking.booking_id === id);
    if (!booking) {
        res.status(404);
        throw new Error("Booking not found");
    }

    res.status(200).json(booking);
});

// Add a new booking
const addBooking = asyncHandler(async (req, res) => {
    const { email, hotel_id, check_in, check_out, room_type, price, guests } = req.body;
    
    // Validate required fields
    if (!email || !hotel_id || !check_in || !check_out || !room_type || !price || !guests) {
        res.status(400);
        throw new Error("All fields are mandatory");
    }

    // Find the user
    const user = await User.findOne({ email });
    if (!user) {
        res.status(404);
        throw new Error("User not found");
    }

    // Find the hotel
    const hotel = await Hotel.findById(hotel_id);
    if (!hotel) {
        res.status(404);
        throw new Error("Hotel not found");
    }

    // Create new booking
    const booking = new Booking({
        user: user._id,
        hotel: hotel._id,
        checkInDate: new Date(check_in),
        checkOutDate: new Date(check_out),
        totalGuests: guests,
        totalPrice: price,
        status: 'confirmed'
    });

    // Save the booking
    await booking.save();

    res.status(201).render('bookingSuccess', { booking });
});

// Update a specific booking
const updateBooking = asyncHandler(async (req, res) => {
    const users = readUsersData();
    const { email } = req.body;
    const user = users.find((user) => user.email === email);
    if (!user) {
        res.status(404);
        throw new Error("User not found");
    }
    const { id } = req.params;
    const updatedBooking = req.body;

    const bookingIndex = user.bookings.findIndex((booking) => booking.booking_id === id);
    if (bookingIndex === -1) {
        res.status(404);
        throw new Error("Booking not found");
    }

    user.bookings[bookingIndex] = {
        ...user.bookings[bookingIndex],
        ...updatedBooking,
    };

    writeUsersData(users);
    res.status(200).json(user.bookings[bookingIndex]);
}); 

// Delete a specific booking
const deleteBooking = asyncHandler(async (req, res) => {
    const users = readUsersData();
    const { email } = req.body;
    const user = users.find((user) => user.email === email);
    if (!user) {
        res.status(404);
        throw new Error("User not found");
    }
    const { id } = req.params;

    const bookingIndex = user.bookings.findIndex((booking) => booking.booking_id === id);
    if (bookingIndex === -1) {
        res.status(404);
        throw new Error("Booking not found");
    }

    user.bookings.splice(bookingIndex, 1);
    writeUsersData(users);
    res.status(200).json({ message: "Booking removed" });
});

// Get bookings by email
const getBookingsByEmail = asyncHandler(async (req, res) => {
    const users = readUsersData();
    const { email } = req.body;
    const user = users.find((user) => user.email === email);
    if (!user) {
        res.status(404);
        throw new Error("User not found");
    }
    const bookings = user.bookings || [];
    res.status(200).json(bookings);
});

module.exports = {
    getBookings,
    addBooking,
    searchBookings,
    getBooking,
    updateBooking,
    deleteBooking,
    getBookingsByEmail,
};
