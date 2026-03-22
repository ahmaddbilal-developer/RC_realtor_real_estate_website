import { useState } from 'react';

const PropertyFilter = () => {
    const [filters, setFilters] = useState({
        type: '',
        location: '',
        priceRange: '',
        dealType: 'buy',
    });

    const handleSearch = () => {
        console.log('Searching with filters:', filters);
        // Add search logic here
    };

    return (
        <div className="relative -mt-20 z-10 container mx-auto px-4 lg:px-8">
            <div className="bg-white rounded-3xl shadow-luxury-lg p-6 lg:p-8 max-w-6xl mx-auto animate-slide-up">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                    {/* Property Type */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-navy-light block">
                            Property Type
                        </label>
                        <select
                            value={filters.type}
                            onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20 transition-all"
                        >
                            <option value="">All Types</option>
                            <option value="house">House</option>
                            <option value="villa">Villa</option>
                            <option value="apartment">Apartment</option>
                            <option value="penthouse">Penthouse</option>
                            <option value="commercial">Commercial</option>
                        </select>
                    </div>

                    {/* Location */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-navy-light block">
                            Location
                        </label>
                        <select
                            value={filters.location}
                            onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20 transition-all"
                        >
                            <option value="">All Locations</option>
                            <option value="downtown">Downtown</option>
                            <option value="suburbs">Suburbs</option>
                            <option value="waterfront">Waterfront</option>
                            <option value="hillside">Hillside</option>
                        </select>
                    </div>

                    {/* Price Range */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-navy-light block">
                            Price Range
                        </label>
                        <select
                            value={filters.priceRange}
                            onChange={(e) => setFilters({ ...filters, priceRange: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20 transition-all"
                        >
                            <option value="">Any Price</option>
                            <option value="0-500k">$0 - $500k</option>
                            <option value="500k-1m">$500k - $1M</option>
                            <option value="1m-2m">$1M - $2M</option>
                            <option value="2m+">$2M+</option>
                        </select>
                    </div>

                    {/* Buy/Rent */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-navy-light block">
                            Deal Type
                        </label>
                        <div className="flex gap-2 h-12">
                            <button
                                onClick={() => setFilters({ ...filters, dealType: 'buy' })}
                                className={`flex-1 rounded-xl font-medium transition-all ${filters.dealType === 'buy'
                                        ? 'bg-navy text-beige'
                                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                    }`}
                            >
                                Buy
                            </button>
                            <button
                                onClick={() => setFilters({ ...filters, dealType: 'rent' })}
                                className={`flex-1 rounded-xl font-medium transition-all ${filters.dealType === 'rent'
                                        ? 'bg-navy text-beige'
                                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                    }`}
                            >
                                Rent
                            </button>
                        </div>
                    </div>

                    {/* Search Button */}
                    <div className="flex items-end">
                        <button
                            onClick={handleSearch}
                            className="w-full bg-gold hover:bg-gold-light text-navy font-semibold px-6 py-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 flex items-center justify-center"
                        >
                            <svg
                                className="w-5 h-5 mr-2"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                />
                            </svg>
                            Search
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PropertyFilter;
