import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <section id="home" className="relative h-screen w-full overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0">
                <img
                    src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920&q=90"
                    alt="Luxury Modern Home"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/70 to-navy/50"></div>
            </div>

            {/* Hero Content */}
            <div className="relative h-full container mx-auto px-4 lg:px-8 flex items-center pt-32 md:pt-40 lg:pt-48">
                <div className="max-w-3xl animate-fade-in">
                    {/* Main Heading */}
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6 leading-tight tracking-tight">
                        Find Luxury Properties
                        <br />
                        <span className="text-gold">With Confidence.</span>
                    </h1>

                    {/* Subtext */}
                    <p className="text-base sm:text-lg md:text-xl text-beige/90 mb-8 md:mb-10 leading-relaxed max-w-2xl tracking-wide">
                        Premium listings, trusted deals, and professional real estate guidance.
                    </p>

                    {/* CTA Button */}
                    <Link
                        to="/properties"
                        className="group bg-gold hover:bg-gold-light text-navy font-semibold px-6 sm:px-8 py-3 sm:py-4 rounded-full text-base sm:text-lg transition-all duration-300 shadow-luxury hover:shadow-luxury-lg hover:scale-105 inline-flex items-center w-full sm:w-auto justify-center"
                    >
                        Discover Properties
                        <svg
                            className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </Link>


                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                <div className="w-6 h-10 border-2 border-gold rounded-full flex items-start justify-center p-2">
                    <div className="w-1 h-3 bg-gold rounded-full"></div>
                </div>
            </div>
        </section >
    );
};

export default Hero;
