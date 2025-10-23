const mongoose = require('mongoose');

const RoomSchema = new mongoose.Schema({
    hotel: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Hotel',
        required: true
    },
    type: {
        type: String,
        required: true,
        trim: true
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    available: {
        type: Boolean,
        default: true
    },
    capacity: {
        type: Number,
        default: 2
    },
    amenities: [{
        type: String
    }]
}, { timestamps: true });

module.exports = mongoose.model('Room', RoomSchema);
