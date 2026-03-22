import { Link } from 'react-router-dom';
import PropertyCard from '../components/PropertyCard';

import { useEffect, useState } from 'react';

const Properties = () => {
    const [activeFilter, setActiveFilter] = useState('All Types');

    // Scroll to top on mount


    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProperties = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/properties');
                const data = await response.json();
                setProperties(data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching properties:', error);
                setLoading(false);
            }
        };

        fetchProperties();
    }, []);

    const filteredProperties = properties.filter(property => {
        if (activeFilter === 'All Types') return true;
        return property.propertyType === activeFilter;
    });

    return (
        <div className="pt-48 min-h-screen bg-neutral-50">
            <div className="container mx-auto px-4 lg:px-8">
                {/* Page Header */}
                <div className="text-center mb-12 animate-fade-in">
                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-navy mb-4">
                        Available <span className="text-gold">Properties</span>
                    </h1>
                    <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                        Explore our exclusive collection of luxury homes, estates, and investment opportunities.
                    </p>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap gap-4 justify-center mb-12 animate-fade-in">
                    {['All Types', 'House', 'Villa', 'Apartment', 'Penthouse'].map((filter) => (
                        <button
                            key={filter}
                            onClick={() => setActiveFilter(filter)}
                            className={`px-6 py-2 rounded-full border transition-all duration-300 ${activeFilter === filter
                                ? 'bg-gold border-gold text-navy font-bold shadow-lg scale-105'
                                : 'bg-white border-gray-200 text-navy hover:border-gold hover:text-gold'
                                }`}
                        >
                            {filter}
                        </button>
                    ))}
                </div>

                {/* Properties Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-20">
                    {filteredProperties.map((property, index) => (
                        <div
                            key={property.id}
                            className="animate-fade-in"
                            style={{ animationDelay: `${index * 0.05}s` }}
                        >
                            <PropertyCard {...property} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Properties;
