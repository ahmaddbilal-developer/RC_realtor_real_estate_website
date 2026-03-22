const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const Property = require('./models/Property');
const User = require('./models/User');
const Service = require('./models/Service');

dotenv.config();

connectDB();

const services = [
    {
        title: "Property Buying Assistance",
        description: "Expert guidance through every step of purchasing your luxury home, from viewing to closing.",
        icon: "buying"
    },
    {
        title: "Property Selling Services",
        description: "Comprehensive marketing strategies to showcase your property to the right buyers for the best price.",
        icon: "selling"
    },
    {
        title: "Rental Solutions",
        description: "Connecting tenants with premium rental properties and landlords with qualified occupants.",
        icon: "rental"
    },
    {
        title: "Investment Consultation",
        description: "Data-driven insights to help identify high-yield real estate investment opportunities.",
        icon: "investment"
    },
    {
        title: "Market Analysis",
        description: "Detailed market reports and valuations to keep you informed of current trends.",
        icon: "market"
    }
];

const properties = [
    {
        title: 'Modern Villa Paradise',
        price: '2.5M',
        location: 'DHA Phase 8, Karachi',
        bedrooms: 5,
        bathrooms: 4,
        areaSqft: '4,500',
        propertyType: 'Villa',
        status: 'Available',
        description: 'Experience the epitome of luxury living in this stunning modern villa. Featuring floor-to-ceiling windows, a private pool, and breathtaking views, this home is designed for those who appreciate the finer things in life.',
        images: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=90'],
        featured: true
    },
    {
        title: 'Luxury Penthouse Suite',
        price: '1.8M',
        location: 'Clifton Block 4, Karachi',
        bedrooms: 3,
        bathrooms: 3,
        areaSqft: '3,200',
        propertyType: 'Penthouse',
        status: 'Available',
        description: 'Soar above the city in this exclusive penthouse suite. With a private terrace, gourmet kitchen, and spa-like bathrooms, every detail has been carefully curated for comfort and style.',
        images: ['https://images.unsplash.com/photo-1565623833408-d77e39b88af6?w=800&q=90'],
        featured: true
    },
    {
        title: 'Elegant Estate Mansion',
        price: '3.2M',
        location: 'DHA Phase 6, Karachi',
        bedrooms: 6,
        bathrooms: 5,
        areaSqft: '6,800',
        propertyType: 'Mansion',
        status: 'Available',
        description: 'A masterpiece of architecture, this elegant estate offers unparalleled privacy and luxury. Expansive gardens, a guest house, and premium finishes make this property a rare find.',
        images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=90'],
        featured: true
    },
    {
        title: 'Contemporary Urban Home',
        price: '1.2M',
        location: 'DHA Phase 5, Karachi',
        bedrooms: 4,
        bathrooms: 3,
        areaSqft: '2,900',
        propertyType: 'House',
        status: 'Available',
        description: 'Ideally located for modern living, this contemporary home features smart home technology, a rooftop deck, and an open concept layout perfect for entertaining.',
        images: ['https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=90']
    },
    {
        title: 'Beachfront Style Villa',
        price: '4.5M',
        location: 'DHA Phase 8, Karachi',
        bedrooms: 7,
        bathrooms: 6,
        areaSqft: '8,200',
        propertyType: 'Villa',
        status: 'Available',
        description: 'Wake up to the cool breeze in this spectacular luxury villa. With panoramic views, proximity to the sea, and luxurious amenities, every day feels like a vacation.',
        images: ['https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=90']
    },
    {
        title: 'Modern City Apartment',
        price: '950K',
        location: 'Clifton Block 2, Karachi',
        bedrooms: 2,
        bathrooms: 2,
        areaSqft: '1,800',
        propertyType: 'Apartment',
        status: 'Available',
        description: 'Live in the heart of the action in this stylish apartment. High ceilings, modern finishes, and a prime location create a unique and inviting atmosphere.',
        images: ['https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=90']
    },
    {
        title: 'Secluded Luxury Retreat',
        price: '2.1M',
        location: 'DHA Phase 6, Karachi',
        bedrooms: 4,
        bathrooms: 3,
        areaSqft: '3,500',
        propertyType: 'House',
        status: 'Available',
        description: 'Escape to tranquility in this secluded retreat. Nestled in a quiet lane, this home offers peace, privacy, and easy access to local parks.',
        images: ['https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=90']
    },
    {
        title: 'Historic Style Mansion',
        price: '5.5M',
        location: 'Clifton Block 9, Karachi',
        bedrooms: 8,
        bathrooms: 7,
        areaSqft: '10,000',
        propertyType: 'Mansion',
        status: 'Available',
        description: 'Own a piece of elegance with this magnificent mansion. Featuring classical details, vast lawns, and timeless architecture suitable for royalty.',
        images: ['https://images.unsplash.com/photo-1505843513577-22bb7d21e455?w=800&q=90']
    },
    {
        title: 'Skyline View Apartment',
        price: '3.8M',
        location: 'DHA Phase 8, Karachi',
        bedrooms: 3,
        bathrooms: 4,
        areaSqft: '4,000',
        propertyType: 'Apartment',
        status: 'Available',
        description: 'Enjoy breathtaking skyline views from this luxurious apartment. Located in a prestigious tower, it offers 5-star amenities and concierge services.',
        images: ['https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=90']
    },
    {
        title: 'Cozy Family House',
        price: '1.5M',
        location: 'DHA Phase 7, Karachi',
        bedrooms: 3,
        bathrooms: 2,
        areaSqft: '2,200',
        propertyType: 'House',
        status: 'Available',
        description: 'Relax and unwind in this cozy home. With a private garden, spacious living area, and modern charm, it\'s the perfect family getaway.',
        images: ['https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=800&q=90']
    },
    {
        title: 'Minimalist Modern Home',
        price: '2.8M',
        location: 'DHA Phase 5, Karachi',
        bedrooms: 4,
        bathrooms: 3,
        areaSqft: '3,100',
        propertyType: 'House',
        status: 'Available',
        description: 'A study in minimalism, this home blurs the lines between indoor and outdoor living. Sleek lines, natural light, and modern finishes define this unique property.',
        images: ['https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=90']
    },
    {
        title: 'Modern Coastal Villa',
        price: '1.9M',
        location: 'DHA Phase 8, Karachi',
        bedrooms: 3,
        bathrooms: 3,
        areaSqft: '2,800',
        propertyType: 'Villa',
        status: 'Available',
        description: 'Live the coastal life to the fullest in this tropical-inspired villa. Lush gardens, open spaces, and sea breezes make this home a true sanctuary.',
        images: ['https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800&q=90']
    },
    {
        title: 'Charming Family Home',
        price: '850K',
        location: 'DHA Phase 4, Karachi',
        bedrooms: 4,
        bathrooms: 2,
        areaSqft: '2,400',
        propertyType: 'House',
        status: 'Available',
        description: 'Perfect for families, this charming home offers a spacious backyard, proximity to top-rated schools, and a friendly community atmosphere.',
        images: ['https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=90']
    },
    {
        title: 'Modern Loft-Style Apartment',
        price: '1.1M',
        location: 'Clifton Block 2, Karachi',
        bedrooms: 2,
        bathrooms: 2,
        areaSqft: '2,000',
        propertyType: 'Apartment',
        status: 'Available',
        description: 'Embrace modern chic in this converted loft-style apartment. High ceilings, raw materials, and open spaces provide a canvas for your creative vision.',
        images: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=90']
    },
    {
        title: 'Mediterranean Estate',
        price: '3.5M',
        location: 'DHA Phase 6, Karachi',
        bedrooms: 5,
        bathrooms: 4,
        areaSqft: '5,500',
        propertyType: 'Mansion',
        status: 'Available',
        description: 'Timeless elegance defines this Mediterranean estate. With archways, courtyards, and tile roofs, it captures the romance of old-world architecture.',
        images: ['https://images.unsplash.com/photo-1572120360610-d971b9d7767c?w=800&q=90']
    },
    {
        title: 'Modern Single-Story Home',
        price: '2.3M',
        location: 'DHA Phase 7, Karachi',
        bedrooms: 4,
        bathrooms: 3,
        areaSqft: '3,800',
        propertyType: 'House',
        status: 'Available',
        description: 'Single-story luxury living at its finest. This modern home features an open floor plan, expansive outdoor living areas, and beautiful landscaping.',
        images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=90']
    },
    {
        title: 'Luxury Scale Villa',
        price: '4.8M',
        location: 'Clifton Block 5, Karachi',
        bedrooms: 5,
        bathrooms: 5,
        areaSqft: '4,200',
        propertyType: 'Villa',
        status: 'Available',
        description: 'The ultimate retreat. This luxury villa offers direct access to amenities, a private pool, and cozy lounges for relaxation.',
        images: ['https://images.unsplash.com/photo-1592595896551-12b371d546d5?w=800&q=90']
    },
    {
        title: 'Classic Restoration Project',
        price: '1.6M',
        location: 'Clifton Block 9, Karachi',
        bedrooms: 5,
        bathrooms: 2,
        areaSqft: '3,000',
        propertyType: 'House',
        status: 'Available',
        description: 'A rare opportunity to restore a classic home. Original details abound, waiting for someone to bring this historic gem back to life.',
        images: ['https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=800&q=90']
    },
    {
        title: 'Creek View Condo',
        price: '2.7M',
        location: 'DHA Phase 8, Karachi',
        bedrooms: 2,
        bathrooms: 2,
        areaSqft: '1,500',
        propertyType: 'Apartment',
        status: 'Available',
        description: 'Luxury creek-side living with stunning city and water views. This condo offers modern amenities and a prime location.',
        images: ['https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=90']
    },
    {
        title: 'Eco-Friendly Modern Home',
        price: '3.1M',
        location: 'DHA Phase 6, Karachi',
        bedrooms: 3,
        bathrooms: 3,
        areaSqft: '2,600',
        propertyType: 'House',
        status: 'Available',
        description: 'Sustainable luxury. This eco-friendly home features solar panels, green furnishings, and energy-efficient design without sacrificing style.',
        images: ['https://images.unsplash.com/photo-1598228723793-52759bba239c?w=800&q=90']
    },
    {
        title: 'Artist\'s Studio Apartment',
        price: '1.4M',
        location: 'Clifton Block 2, Karachi',
        bedrooms: 1,
        bathrooms: 1,
        areaSqft: '1,200',
        propertyType: 'Apartment',
        status: 'Available',
        description: 'Inspire your creativity in this artist\'s studio apartment. Light-filled spaces and an open layout provide the perfect environment for work and play.',
        images: ['https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=90']
    },
    {
        title: 'Grand Colonial Estate',
        price: '6.2M',
        location: 'Clifton Block 9, Karachi',
        bedrooms: 7,
        bathrooms: 6,
        areaSqft: '9,000',
        propertyType: 'Mansion',
        status: 'Available',
        description: 'A statement of power and prestige. This grand colonial estate sits on expansive grounds and features classic architecture and refined interiors.',
        images: ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=90']
    },
    {
        title: 'Starter Home with Potential',
        price: '750K',
        location: 'DHA Phase 2, Karachi',
        bedrooms: 3,
        bathrooms: 2,
        areaSqft: '1,800',
        propertyType: 'House',
        status: 'Available',
        description: 'A great entry into the market. This starter home offers solid construction and plenty of potential for updates and customization.',
        images: ['https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=90']
    },
    {
        title: 'Exclusive Creek-View Estate',
        price: '5.0M',
        location: 'DHA Phase 8, Karachi',
        bedrooms: 4,
        bathrooms: 4,
        areaSqft: '3,000',
        propertyType: 'Villa',
        status: 'Available',
        description: 'The ultimate in privacy. This estate offers complete seclusion, luxury, and breathtaking views of the creek.',
        images: ['https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?w=800&q=90']
    },
    {
        title: 'Urban Townhouse',
        price: '2.4M',
        location: 'Clifton Block 8, Karachi',
        bedrooms: 4,
        bathrooms: 3,
        areaSqft: '2,800',
        propertyType: 'Townhouse',
        status: 'Available',
        description: 'Classic brownstone charm meets modern convenience in this urban townhouse. Located in a historic neighborhood, it offers walkability and style.',
        images: ['https://images.unsplash.com/photo-1599423300746-b62533397364?w=800&q=90']
    },
    {
        title: 'Sky Garden Penthouse',
        price: '4.2M',
        location: 'DHA Phase 8, Karachi',
        bedrooms: 4,
        bathrooms: 5,
        areaSqft: '3,800',
        propertyType: 'Penthouse',
        status: 'Available',
        description: 'Living in the clouds. This sky garden penthouse features a private lush rooftop, floor-to-ceiling glass, and 360-degree views of the city.',
        images: ['https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800&q=90']
    },
    {
        title: 'Modern Bayview Penthouse',
        price: '3.6M',
        location: 'Clifton Block 4, Karachi',
        bedrooms: 3,
        bathrooms: 3,
        areaSqft: '2,900',
        propertyType: 'Penthouse',
        status: 'Available',
        description: 'Perched above the city, this modern penthouse offers sleek design, premium finishes, and an expansive terrace for entertaining.',
        images: ['https://images.unsplash.com/photo-1515263487990-61b07816b324?w=800&q=90']
    }
];

const importData = async () => {
    try {
        await Property.deleteMany();
        await User.deleteMany();
        await Service.deleteMany();

        await Property.insertMany(properties);
        await Service.insertMany(services);

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

const destroyData = async () => {
    try {
        await Property.deleteMany();
        await User.deleteMany();
        await Service.deleteMany();

        console.log('Data Destroyed!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

if (process.argv[2] === '-d') {
    destroyData();
} else {
    importData();
}
