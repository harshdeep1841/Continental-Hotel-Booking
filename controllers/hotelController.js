const asyncHandler = require('express-async-handler');
const Hotel = require('../models/Hotel');

/**
 * Get all hotels
 * @route GET /api/hotels
 * @access Public
 */
const getHotels = asyncHandler(async (req, res) => {
    const hotels = await Hotel.find();
    res.status(200).json(hotels);
});

/**
 * Get a single hotel by ID
 * @route GET /api/hotels/:id
 * @access Public
 */
const getHotel = asyncHandler(async (req, res) => {
    const hotel = await Hotel.findById(req.params.id);
    
    if (!hotel) {
        res.status(404);
        throw new Error('Hotel not found');
    }
    
    res.status(200).json(hotel);
});

/**
 * Add a new hotel
 * @route POST /api/hotels
 * @access Private (admin)
 */
const addHotel = asyncHandler(async (req, res) => {
    const { 
        name, 
        description, 
        location, 
        price, 
        rooms, 
        amenities, 
        rating 
    } = req.body;

    const hotel = new Hotel({
        name,
        description,
        location,
        price,
        rooms: {
            total: rooms.total,
            available: rooms.available
        },
        amenities,
        rating
    });

    const createdHotel = await hotel.save();
    res.status(201).json(createdHotel);
});

/**
 * Update a hotel
 * @route PUT /api/hotels/:id
 * @access Private (admin)
 */
const updateHotel = asyncHandler(async (req, res) => {
    const { 
        name, 
        description, 
        location, 
        price, 
        rooms, 
        amenities, 
        rating 
    } = req.body;

    const hotel = await Hotel.findById(req.params.id);

    if (!hotel) {
        res.status(404);
        throw new Error('Hotel not found');
    }

    hotel.name = name || hotel.name;
    hotel.description = description || hotel.description;
    hotel.location = location || hotel.location;
    hotel.price = price || hotel.price;
    
    if (rooms) {
        hotel.rooms.total = rooms.total || hotel.rooms.total;
        hotel.rooms.available = rooms.available || hotel.rooms.available;
    }
    
    hotel.amenities = amenities || hotel.amenities;
    hotel.rating = rating || hotel.rating;

    const updatedHotel = await hotel.save();
    res.status(200).json(updatedHotel);
});

/**
 * Delete a hotel
 * @route DELETE /api/hotels/:id
 * @access Private (admin)
 */
const deleteHotel = asyncHandler(async (req, res) => {
    const hotel = await Hotel.findById(req.params.id);

    if (!hotel) {
        res.status(404);
        throw new Error('Hotel not found');
    }

    await hotel.deleteOne();
    res.status(200).json({ message: 'Hotel removed' });
});

/**
 * Get rooms for a hotel
 * @route GET /api/hotels/:hotelId/rooms
 * @access Public
 */
const getRooms = asyncHandler(async (req, res) => {
    const hotel = await Hotel.findById(req.params.hotelId);

    if (!hotel) {
        res.status(404);
        throw new Error('Hotel not found');
    }

    // This is a placeholder. In a real app, you might have a separate Room model
    res.status(200).json({ 
        total: hotel.rooms.total, 
        available: hotel.rooms.available 
    });
});

/**
 * Add a room to a hotel
 * @route POST /api/hotels/:hotelId/rooms
 * @access Private (admin)
 */
const addRoom = asyncHandler(async (req, res) => {
    const hotel = await Hotel.findById(req.params.hotelId);

    if (!hotel) {
        res.status(404);
        throw new Error('Hotel not found');
    }

    // Increment total and available rooms
    hotel.rooms.total += 1;
    hotel.rooms.available += 1;

    await hotel.save();

    res.status(201).json({ 
        message: 'Room added', 
        total: hotel.rooms.total, 
        available: hotel.rooms.available 
    });
});

/**
 * Get a specific room
 * @route GET /api/hotels/:hotelId/rooms/:roomId
 * @access Public
 */
const getRoom = asyncHandler(async (req, res) => {
    // Placeholder implementation
    res.status(200).json({ 
        message: 'Room details not implemented', 
        hotelId: req.params.hotelId, 
        roomId: req.params.roomId 
    });
});

/**
 * Update a room
 * @route PUT /api/hotels/:hotelId/rooms/:roomId
 * @access Private (admin)
 */
const updateRoom = asyncHandler(async (req, res) => {
    // Placeholder implementation
    res.status(200).json({ 
        message: 'Room update not implemented', 
        hotelId: req.params.hotelId, 
        roomId: req.params.roomId 
    });
});

/**
 * Delete a room
 * @route DELETE /api/hotels/:hotelId/rooms/:roomId
 * @access Private (admin)
 */
const deleteRoom = asyncHandler(async (req, res) => {
    const hotel = await Hotel.findById(req.params.hotelId);

    if (!hotel) {
        res.status(404);
        throw new Error('Hotel not found');
    }

    // Decrement total and available rooms
    if (hotel.rooms.total > 0) {
        hotel.rooms.total -= 1;
        hotel.rooms.available -= 1;
    }

    await hotel.save();

    res.status(200).json({ 
        message: 'Room deleted', 
        total: hotel.rooms.total, 
        available: hotel.rooms.available 
    });
});

module.exports = {
    getHotels,
    getHotel,
    addHotel,
    updateHotel,
    deleteHotel,
    getRooms,
    getRoom,
    addRoom,
    updateRoom,
    deleteRoom
};