const express = require('express');
const path = require('path');
const router = express.Router();
const Hotel = require('../models/Hotel');

// Static Page Routes
const routes = [
    { path: '/', file: 'index' },
    { path: '/auth', file: 'auth' },
    { path: '/book', file: 'book' },
    { path: '/events', file: 'events' },
    { path: '/dining', file: 'dining' },
    { path: '/contact', file: 'contact' },
    { path: '/about', file: 'about' },
    { path: '/bookings', file: 'bookings' },
];



// Route handling
routes.forEach(route => {
    router.get(route.path, async (req, res) => {
        try {
            if (route.path === '/') {
                // Handle index route (Home page)
                const hotels = await Hotel.find();
                return res.render(route.file, { hotels });
            } else if (route.path === '/book') {
                //http://localhost:8081/book?hotel=682453f45e64ddf7c072b6c9&check_in=2025-05-15&check_out=2025-05-16&guests=1
                // Handle book page
                console.log(req.body);
                const hotels = await Hotel.find();
                const hotelId = req.query.hotel;
                const check_in = req.query.check_in;
                const check_out = req.query.check_out;
                const guests = req.query.guests;
                const selectedHotel = hotelId 
                    ? hotels.find(h => h._id.toString() === hotelId) 
                    : hotels[0];  // Default to first hotel if no hotel is selected

                // Pass title here
                return res.render(route.file, { hotels, selectedHotel, title: 'Book a Hotel', check_in, check_out, guests });
            } 
            else {
                // Handle other static routes (auth, events, dining, etc.)
                return res.render(route.file);
            }
        } catch (error) {
            console.error(`Error rendering ${route.path}:`, error);
            return res.status(500).render('500', { message: 'Server Error' });
        }
    });
});

// Dynamic Hotel Page (single hotel page)
router.get('/hotels/:id', async (req, res) => {
    try {
        const hotel = await Hotel.findById(req.params.id);

        if (!hotel) {
            return res.status(404).render('404', { message: 'Hotel not found', title: '404 - Hotel Not Found' });
        }

        // Render the common hotel template
        res.render('hotels', { hotel, title: `${hotel.name} - The Continental` });
    } catch (error) {
        console.error('Error rendering hotel page:', error);
        res.status(500).render('500', { message: 'An error occurred while loading the hotel page', title: '500 - Server Error' });
    }
});

module.exports = router;
