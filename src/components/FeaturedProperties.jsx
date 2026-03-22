import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import PropertyCard from './PropertyCard';


const FeaturedProperties = () => {
    const [featuredProperties, setFeaturedProperties] = useState([]);

    useEffect(() => {
        const fetchProperties = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/properties');
                const data = await response.json();
                // Assuming data is an array of all properties. Filter for featured if needed, or just take first 6.
                // Prompt said "Featured properties" for Home. The existing code sliced 0, 6.
                // Seeder set "featured: true" for first 3. Let's just take the first 6 for now to match behavior, or filter.
                // Existing code: const featuredProperties = properties.slice(0, 6);
                setFeaturedProperties(data.slice(0, 6));
            } catch (error) {
                console.error('Error fetching properties sequences:', error);
            }
        };

        fetchProperties();
    }, []);

    return (
        <section id="properties" className="py-20 bg-gradient-to-b from-beige-light to-white">
            <div className="container mx-auto px-4 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-16 animate-slide-up px-4">
                    <span className="text-gold font-semibold text-sm uppercase tracking-wider">
                        Explore Our Portfolio
                    </span>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-navy mt-4 mb-6 leading-tight tracking-tight">
                        Featured <span className="text-gold">Properties</span>
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
                        Handpicked luxury properties that define elegance and sophistication.
                        Each home is a masterpiece waiting for its perfect owner.
                    </p>
                </div>


                {/* Properties Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {featuredProperties.map((property, index) => (
                        <div
                            key={property.id}
                            className="animate-fade-in"
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <PropertyCard {...property} />
                        </div>
                    ))}
                </div>

                {/* View All Button */}
                <div className="text-center mt-12">
                    <Link to="/properties" className="bg-navy hover:bg-gold text-beige hover:text-navy font-semibold px-10 py-4 rounded-full transition-all duration-300 shadow-luxury hover:shadow-luxury-lg hover:scale-105 inline-flex items-center">
                        View All Properties
                        <svg
                            className="ml-2 w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default FeaturedProperties;
