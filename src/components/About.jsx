const About = () => {
    return (
        <section id="about" className="py-20 bg-beige">
            <div className="container mx-auto px-4 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Image Column */}
                    <div className="animate-fade-in">
                        <div className="relative rounded-3xl overflow-hidden shadow-luxury-lg">
                            <img
                                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&q=90"
                                alt="Rizwan Chaudhary - Professional Realtor"
                                className="w-full h-[600px] object-cover"
                            />
                            {/* Overlay Badge */}
                            <div className="absolute bottom-8 left-8 bg-gold text-navy px-6 py-4 rounded-2xl shadow-xl">
                                <p className="text-3xl font-bold">15+</p>
                                <p className="text-sm font-medium">Years Experience</p>
                            </div>
                        </div>
                    </div>

                    {/* Content Column */}
                    <div className="animate-slide-up">
                        <span className="text-gold font-medium text-sm uppercase tracking-wider">
                            About Me
                        </span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-navy mt-4 mb-6">
                            Your Trusted Real Estate
                            <span className="text-gradient"> Professional</span>
                        </h2>

                        <p className="text-gray-700 text-lg leading-relaxed mb-6">
                            <strong className="text-navy">Rizwan Chaudhary</strong> is a trusted real estate professional
                            delivering premium residential and commercial property solutions with transparency and expertise.
                        </p>

                        <p className="text-gray-600 text-lg leading-relaxed mb-8">
                            With over 15 years of experience in the luxury real estate market, I've helped hundreds of
                            clients find their dream homes and make sound investment decisions. My commitment to excellence,
                            market knowledge, and client-first approach has made me a sought-after realtor in the industry.
                        </p>

                        {/* Core Values */}
                        <div className="space-y-4 mb-8">
                            {[
                                { icon: '✓', text: 'Integrity & Transparency in Every Deal' },
                                { icon: '✓', text: 'Deep Market Knowledge & Expertise' },
                                { icon: '✓', text: 'Personalized Client-Centric Service' },
                                { icon: '✓', text: 'Proven Track Record of Success' },
                            ].map((value, index) => (
                                <div key={index} className="flex items-center">
                                    <div className="w-8 h-8 rounded-full bg-gold flex items-center justify-center text-navy font-bold mr-3">
                                        {value.icon}
                                    </div>
                                    <span className="text-gray-700 font-medium">{value.text}</span>
                                </div>
                            ))}
                        </div>

                        {/* CTA Button */}
                        <button
                            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                            className="bg-navy hover:bg-gold text-beige hover:text-navy font-semibold px-8 py-4 rounded-full transition-all duration-300 shadow-luxury hover:shadow-luxury-lg hover:scale-105 inline-flex items-center"
                        >
                            Get In Touch
                            <svg
                                className="ml-2 w-5 h-5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
