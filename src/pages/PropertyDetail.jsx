import { useParams, Link } from 'react-router-dom';

import { useEffect, useState } from 'react';

const PropertyDetail = () => {
    const { id } = useParams();
    const [property, setProperty] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeImage, setActiveImage] = useState(0);

    useEffect(() => {
        window.scrollTo(0, 0);
        const fetchProperty = async () => {
            try {
                const response = await fetch(`http://localhost:5000/api/properties/${id}`);
                if (response.ok) {
                    const data = await response.json();
                    setProperty(data);
                }
                setLoading(false);
            } catch (error) {
                console.error('Error fetching property:', error);
                setLoading(false);
            }
        };
        fetchProperty();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center pt-20">
                <div className="text-xl text-navy">Loading...</div>
            </div>
        );
    }

    if (!property) {
        return (
            <div className="min-h-screen flex items-center justify-center pt-20">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-navy mb-4">Property Not Found</h2>
                    <Link to="/properties" className="text-gold hover:underline">Back to Properties</Link>
                </div>
            </div>
        );
    }

    // Use images from API or fallback
    const images = property.images && property.images.length > 0 ? property.images : [
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=90'
    ];

    return (
        <div className="pt-48 min-h-screen bg-neutral-50 pb-20">
            <div className="container mx-auto px-4 lg:px-8">
                {/* Breadcrumb */}
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
                    <Link to="/" className="hover:text-gold">Home</Link>
                    <span>/</span>
                    <Link to="/properties" className="hover:text-gold">Properties</Link>
                    <span>/</span>
                    <span className="text-navy font-medium truncate">{property.title}</span>
                </div>

                {/* Title Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl md:text-5xl font-serif font-bold text-navy mb-2">{property.title}</h1>
                        <div className="flex items-center text-gray-600 text-lg">
                            <svg className="w-5 h-5 mr-2 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            {property.location}
                        </div>
                    </div>
                    <div className="text-right">
                        <div className="text-3xl font-bold text-gold">${property.price}</div>
                        <div className="text-sm text-gray-500 uppercase tracking-wide">{property.status}</div>
                    </div>
                </div>

                {/* Image Gallery */}
                <div id="property-gallery" className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-12 h-[600px]">
                    {/* Main Image */}
                    <div className="lg:col-span-2 h-full rounded-2xl overflow-hidden shadow-xl">
                        <img
                            src={images[activeImage]}
                            alt={property.title}
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                        />
                    </div>
                    {/* Thumbnails */}
                    <div className="grid grid-cols-1 gap-4 h-full">
                        {images.slice(0, 3).map((img, idx) => (
                            <div
                                key={idx}
                                className={`rounded-xl overflow-hidden cursor-pointer border-2 ${activeImage === idx ? 'border-gold' : 'border-transparent'}`}
                                onClick={() => setActiveImage(idx)}
                            >
                                <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
                            </div>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Details Column */}
                    <div className="lg:col-span-2 space-y-12">
                        {/* Key Features */}
                        <div className="grid grid-cols-3 gap-6 p-8 bg-white rounded-2xl shadow-sm border border-gray-100">
                            <div className="flex flex-col items-center justify-center text-center p-4 border-r border-gray-100 last:border-0">
                                <svg className="w-8 h-8 text-gold mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                                </svg>
                                <span className="font-bold text-xl text-navy">{property.bedrooms}</span>
                                <span className="text-gray-500 text-sm">Bedrooms</span>
                            </div>
                            <div className="flex flex-col items-center justify-center text-center p-4 border-r border-gray-100 last:border-0">
                                <svg className="w-8 h-8 text-gold mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                                </svg>
                                <span className="font-bold text-xl text-navy">{property.bathrooms}</span>
                                <span className="text-gray-500 text-sm">Bathrooms</span>
                            </div>
                            <div className="flex flex-col items-center justify-center text-center p-4">
                                <svg className="w-8 h-8 text-gold mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                                </svg>
                                <span className="font-bold text-xl text-navy">{property.areaSqft}</span>
                                <span className="text-gray-500 text-sm">Sq Ft</span>
                            </div>
                        </div>

                        {/* Description */}
                        <div>
                            <h2 className="text-2xl font-bold text-navy mb-6">Description</h2>
                            <p className="text-gray-600 leading-relaxed text-lg">
                                {property.description || "Luxurious property in a prime location. Contact us for more details."}
                            </p>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 sticky top-32">
                            <h3 className="text-xl font-bold text-navy mb-6">Interested in this property?</h3>

                            <div className="space-y-4">
                                <a href="tel:+923363778978" className="block w-full py-4 bg-navy hover:bg-gold text-white hover:text-navy text-center font-bold rounded-xl transition-all duration-300">
                                    Call Now
                                </a>
                                <a href="https://wa.me/923363778978" target="_blank" rel="noopener noreferrer" className="block w-full py-4 bg-[#25D366] hover:bg-[#128C7E] text-white text-center font-bold rounded-xl transition-all duration-300">
                                    WhatsApp
                                </a>
                                <Link to="/contact" className="block w-full py-4 bg-transparent border-2 border-navy hover:bg-navy text-navy hover:text-white text-center font-bold rounded-xl transition-all duration-300">
                                    Email Enquiry
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PropertyDetail;
