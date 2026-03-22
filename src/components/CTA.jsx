import { Link } from 'react-router-dom';

const CTA = () => {
    return (
        <section className="relative py-24 overflow-hidden">
            {/* Background with Parallax Effect */}
            <div className="absolute inset-0">
                <img
                    src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=1920&q=90"
                    alt="Luxury Property"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-navy/90"></div>
            </div>

            {/* Content */}
            <div className="relative container mx-auto px-4 lg:px-8 text-center">
                <div className="max-w-4xl mx-auto animate-slide-up">
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6 leading-tight">
                        Let's Find Your Perfect
                        <br />
                        <span className="text-gradient">Property Today</span>
                    </h2>

                    <p className="text-beige/90 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
                        Whether you're buying, selling, or investing, I'm here to guide you every step
                        of the way. Let's make your real estate dreams a reality.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <Link
                            to="/contact"
                            className="group bg-gold hover:bg-gold-light text-navy font-semibold px-8 sm:px-10 py-3 sm:py-4 rounded-full text-base sm:text-lg transition-all duration-300 shadow-luxury-lg hover:shadow-2xl hover:scale-105 inline-flex items-center w-full sm:w-auto justify-center"
                        >
                            Contact Now
                            <svg
                                className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </Link>

                        <a
                            href="tel:+923363778978"
                            className="group bg-transparent border-2 border-beige hover:bg-beige text-beige hover:text-navy font-semibold px-8 sm:px-10 py-3 sm:py-4 rounded-full text-base sm:text-lg transition-all duration-300 inline-flex items-center w-full sm:w-auto justify-center"
                        >
                            <svg
                                className="mr-2 w-5 h-5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                            Call Now
                        </a>
                    </div>

                    {/* Trust Badges */}
                    <div className="mt-12 md:mt-16 grid grid-cols-3 gap-4 sm:gap-8 max-w-2xl mx-auto">
                        <div className="text-center">
                            <div className="text-gold text-2xl sm:text-3xl font-bold mb-2">500+</div>
                            <div className="text-beige/80 text-xs sm:text-sm">Happy Clients</div>
                        </div>
                        <div className="text-center">
                            <div className="text-gold text-2xl sm:text-3xl font-bold mb-2">$2B+</div>
                            <div className="text-beige/80 text-xs sm:text-sm">Properties Sold</div>
                        </div>
                        <div className="text-center">
                            <div className="text-gold text-2xl sm:text-3xl font-bold mb-2">15+</div>
                            <div className="text-beige/80 text-xs sm:text-sm">Years Experience</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CTA;
