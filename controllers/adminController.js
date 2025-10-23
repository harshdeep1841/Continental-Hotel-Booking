const Hotel = require('../models/Hotel');
const Room = require('../models/Room');

// Simple hardcoded admin credentials
const ADMIN_USERNAME = 'admin';
const ADMIN_PASSWORD = 'admin123';

exports.getLogin = (req, res) => {
    res.render('admin/login');
};

exports.postLogin = (req, res) => {
    const { username, password } = req.body;
    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
        req.session.isAdmin = true;
        return res.redirect('/admin/dashboard');
    }
    res.render('admin/login', { error: 'Invalid credentials' });
};

exports.logout = (req, res) => {
    req.session.isAdmin = false;
    res.redirect('/admin/login');
};

exports.getDashboard = async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    
    const totalHotels = await Hotel.countDocuments();
    const totalRooms = await Room.countDocuments();
    
    res.render('admin/dashboard', { totalHotels, totalRooms });
};

exports.getHotels = async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    
    const hotels = await Hotel.find();
    res.render('admin/hotels', { hotels });
};

exports.getCreateHotel = (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    
    res.render('admin/hotel-form', { hotel: {} });
};

exports.postCreateHotel = async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    
    try {
        const hotel = new Hotel(req.body);
        await hotel.save();
        res.redirect('/admin/hotels');
    } catch (error) {
        res.render('admin/hotel-form', { hotel: req.body, error: error.message });
    }
};

exports.getEditHotel = async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    
    const hotel = await Hotel.findById(req.params.id);
    res.render('admin/hotel-form', { hotel });
};

exports.postEditHotel = async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    
    try {
        await Hotel.findByIdAndUpdate(req.params.id, req.body);
        res.redirect('/admin/hotels');
    } catch (error) {
        res.render('admin/hotel-form', { hotel: req.body, error: error.message });
    }
};

exports.deleteHotel = async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    
    await Hotel.findByIdAndDelete(req.params.id);
    res.redirect('/admin/hotels');
};

exports.getRooms = async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    
    const rooms = await Room.find().populate('hotel');
    res.render('admin/rooms', { rooms });
};

exports.getCreateRoom = async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    
    const hotels = await Hotel.find();
    res.render('admin/room-form', { room: {}, hotels });
};

exports.postCreateRoom = async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    
    try {
        const room = new Room(req.body);
        await room.save();
        res.redirect('/admin/rooms');
    } catch (error) {
        const hotels = await Hotel.find();
        res.render('admin/room-form', { room: req.body, hotels, error: error.message });
    }
};

exports.getEditRoom = async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    
    const room = await Room.findById(req.params.id);
    const hotels = await Hotel.find();
    res.render('admin/room-form', { room, hotels });
};

exports.postEditRoom = async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    
    try {
        await Room.findByIdAndUpdate(req.params.id, req.body);
        res.redirect('/admin/rooms');
    } catch (error) {
        const hotels = await Hotel.find();
        res.render('admin/room-form', { room: req.body, hotels, error: error.message });
    }
};

exports.deleteRoom = async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    
    await Room.findByIdAndDelete(req.params.id);
    res.redirect('/admin/rooms');
};
