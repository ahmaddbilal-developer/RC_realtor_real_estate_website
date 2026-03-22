const Property = require('../models/Property');

// @desc    Get all properties
// @route   GET /api/properties
// @access  Public
const getProperties = async (req, res) => {
    try {
        const { type } = req.query;
        let query = {};

        if (type && type !== 'All Types') {
            query.propertyType = type;
        }

        const properties = await Property.find(query);
        res.json(properties);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single property
// @route   GET /api/properties/:id
// @access  Public
const getPropertyById = async (req, res) => {
    try {
        const property = await Property.findById(req.params.id);

        if (property) {
            res.json(property);
        } else {
            res.status(404);
            throw new Error('Property not found');
        }
    } catch (error) {
        res.status(404).json({ message: 'Property not found' });
    }
};

// @desc    Create a property
// @route   POST /api/properties
// @access  Private/Admin
const createProperty = async (req, res) => {
    try {
        const property = new Property(req.body);
        const createdProperty = await property.save();
        res.status(201).json(createdProperty);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Update a property
// @route   PUT /api/properties/:id
// @access  Private/Admin
const updateProperty = async (req, res) => {
    try {
        const {
            title, description, price, propertyType,
            bedrooms, bathrooms, areaSqft, location,
            images, featured, status
        } = req.body;

        const property = await Property.findById(req.params.id);

        if (property) {
            property.title = title || property.title;
            property.description = description || property.description;
            property.price = price || property.price;
            property.propertyType = propertyType || property.propertyType;
            property.bedrooms = bedrooms || property.bedrooms;
            property.bathrooms = bathrooms || property.bathrooms;
            property.areaSqft = areaSqft || property.areaSqft;
            property.location = location || property.location;
            property.images = images || property.images;
            property.featured = featured !== undefined ? featured : property.featured;
            property.status = status || property.status;

            const updatedProperty = await property.save();
            res.json(updatedProperty);
        } else {
            res.status(404);
            throw new Error('Property not found');
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Delete a property
// @route   DELETE /api/properties/:id
// @access  Private/Admin
const deleteProperty = async (req, res) => {
    try {
        const property = await Property.findById(req.params.id);

        if (property) {
            await property.deleteOne();
            res.json({ message: 'Property removed' });
        } else {
            res.status(404);
            throw new Error('Property not found');
        }
    } catch (error) {
        res.status(404).json({ message: 'Property not found' });
    }
};

module.exports = {
    getProperties,
    getPropertyById,
    createProperty,
    updateProperty,
    deleteProperty,
};
