const mongoose = require('mongoose');
const Hotel = require('../models/Hotel');
const User = require('../models/User');
const Booking = require('../models/Booking');
require('dotenv').config();

const hotels = [
    {
        name: 'Château Lumière',
        description: 'A luxurious hotel nestled in the heart of the city, offering breathtaking views and unparalleled comfort.',
        location: 'Paris, France',
        price: 450,
        rooms: {
            total: 100,
            available: 75
        },
        amenities: [
            { icon: 'wifi', name: 'Free WiFi', description: 'High-speed internet throughout the hotel' },
            { icon: 'pool', name: 'Swimming Pool', description: 'Rooftop infinity pool with city views' }
        ],
        rating: 4.7,
        heroImage: 'https://images.unsplash.com/photo-1568084680786-a84f91d1153c',
        gallery: [
            'https://images.unsplash.com/photo-1566073771259-6a90163b7988'
        ],
        roomDetails: [
            { id: 'room1', name: 'Deluxe Room', description: 'A spacious room with a king-size bed and elegant décor.', price: 450, capacity: 2, image: 'https://via.placeholder.com/800x400?text=Deluxe+Room' },
            { id: 'room2', name: 'Superior Room', description: 'A comfortable room with modern amenities and a view of the city.', price: 400, capacity: 2, image: 'https://via.placeholder.com/800x400?text=Superior+Room' },
            { id: 'room3', name: 'Standard Room', description: 'A cozy room ideal for budget-conscious travelers.', price: 350, capacity: 2, image: 'https://via.placeholder.com/800x400?text=Standard+Room' }
        ]
    },
    {
        name: 'Manhattan Loft',
        description: 'An iconic New York hotel offering modern luxury and stunning skyline views.',
        location: 'New York, USA',
        price: 550,
        rooms: {
            total: 80,
            available: 60
        },
        amenities: [
            { icon: 'gym', name: 'Fitness Center', description: 'State-of-the-art gym equipment' },
            { icon: 'restaurant', name: 'Rooftop Restaurant', description: 'Gourmet dining with panoramic views' }
        ],
        rating: 4.5,
        heroImage: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0',
        gallery: [
            'https://images.unsplash.com/photo-1542744173-8e7e53415bb0'
        ],
        roomDetails: [
            { id: 'room1', name: 'Penthouse Suite', description: 'Luxurious penthouse with stunning city views.', price: 800, capacity: 3, image: 'https://via.placeholder.com/800x400?text=Penthouse+Suite' },
            { id: 'room2', name: 'Luxury Room', description: 'Elegantly designed room with premium amenities.', price: 600, capacity: 2, image: 'https://via.placeholder.com/800x400?text=Luxury+Room' },
            { id: 'room3', name: 'Classic Room', description: 'Charming room with a cozy atmosphere and excellent service.', price: 500, capacity: 2, image: 'https://via.placeholder.com/800x400?text=Classic+Room' }
        ]
    },
    {
        name: 'Sunset Resort',
        description: 'A beautiful beachfront resort offering a relaxing getaway with serene ocean views.',
        location: 'Malibu, USA',
        price: 700,
        rooms: {
            total: 50,
            available: 45
        },
        amenities: [
            { icon: 'beach', name: 'Private Beach', description: 'Exclusive access to a private beach' },
            { icon: 'spa', name: 'Spa & Wellness', description: 'A luxurious spa offering a range of treatments' }
        ],
        rating: 4.8,
        heroImage: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39',
        gallery: [
            'https://images.unsplash.com/photo-1524601990733-4f43b1e5e56a'
        ],
        roomDetails: [
            { id: 'room1', name: 'Ocean View Suite', description: 'Spacious suite with a private balcony and ocean views.', price: 900, capacity: 3, image: 'https://via.placeholder.com/800x400?text=Ocean+View+Suite' },
            { id: 'room2', name: 'Beachfront Room', description: 'Room right by the beach with amazing views and fresh air.', price: 750, capacity: 2, image: 'https://via.placeholder.com/800x400?text=Beachfront+Room' },
            { id: 'room3', name: 'Poolside Room', description: 'A comfortable room with easy access to the resort’s pool.', price: 650, capacity: 2, image: 'https://via.placeholder.com/800x400?text=Poolside+Room' }
        ]
    }
];

mongoose.connect(process.env.MONGODB_URI, { 
    useNewUrlParser: true, 
    useUnifiedTopology: true 
})
.then(async () => {
    console.log('Connected to MongoDB');

    // Clear all collections before seeding
    await Hotel.deleteMany({});
    await User.deleteMany({});
    await Booking.deleteMany({});

    console.log('All collections cleared');
    
    // Insert new hotels
    await Hotel.insertMany(hotels);
    
    console.log('Hotels seeded successfully');
    mongoose.connection.close();
})
.catch(err => {
    console.error('Error seeding hotels:', err);
    mongoose.connection.close();
});
