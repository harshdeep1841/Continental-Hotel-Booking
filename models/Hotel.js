const mongoose = require('mongoose');

const HotelSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true
    },
    location: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    rooms: {
        total: {
            type: Number,
            required: true
        },
        available: {
            type: Number,
            required: true
        }
    },
    amenities: [{
        icon: String,
        name: String,
        description: String
    }],
    rating: {
        type: Number,
        min: 0,
        max: 5,
        default: 0
    },
    heroImage: {
        type: String,
        default: 'https://images.unsplash.com/photo-1566073771259-6a90163b7988?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80'
    },
    gallery: {
        type: [String],
        default: ['https://images.unsplash.com/photo-1566073771259-6a90163b7988?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80']
    },
    roomDetails: [{
        id: String,
        name: String,
        description: String,
        price: Number,
        capacity: Number,
        image: String
    }],
    reviews: [{
        author: String,
        rating: Number,
        content: String
    }]
}, {
    timestamps: true
});

module.exports = mongoose.model('Hotel', HotelSchema);
