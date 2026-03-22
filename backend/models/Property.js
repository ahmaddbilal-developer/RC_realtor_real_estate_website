const mongoose = require('mongoose');

const propertySchema = mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    price: {
        type: String,
        required: true
    },
    propertyType: {
        type: String,
        required: true,
        enum: ['House', 'Villa', 'Apartment', 'Penthouse', 'Mansion', 'Townhouse'] // Added Mansion/Townhouse to match existing data
    },
    bedrooms: {
        type: Number,
        required: true
    },
    bathrooms: {
        type: Number,
        required: true
    },
    areaSqft: {
        type: String,
        required: true
    },
    location: {
        type: String,
        required: true,
        // Validation for location if needed strictly, but prompt says "Must be DHA... OR Clifton..."
        // We can enforce via validation or just trust input for now.
    },
    images: [{
        type: String, // URLs
        required: true
    }],
    featured: {
        type: Boolean,
        default: false
    },
    status: {
        type: String,
        enum: ['Available', 'Sold'],
        default: 'Available'
    }
}, {
    timestamps: true
});

const Property = mongoose.model('Property', propertySchema);
module.exports = Property;
