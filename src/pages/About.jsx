import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import rizwanProfile from '../assets/rizwan-profile.jpg';

const About = () => {


    return (
        <div className="pt-48 min-h-screen bg-navy text-white">
            <div className="container mx-auto px-4 lg:px-8 pb-20">
                {/* Header */}
                <div className="text-center mb-16 animate-fade-in">
                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
                        About <span className="text-gold">Rizwan Chaudhary</span>
                    </h1>
                    <p className="text-beige/80 max-w-2xl mx-auto text-lg">
                        Your trusted partner in luxury real estate, dedicated to finding your perfect home.
                    </p>
                </div>

                {/* Main Content */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
                    {/* Image Placeholder - User should replace this */}
                    <div className="relative animate-slide-right">
                        <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border-4 border-gold/20 group">
                            <img
                                src={rizwanProfile}
                                alt="Rizwan Chaudhary"
                                className="w-full h-full object-cover object-top transform transition-transform duration-700 group-hover:scale-105"
                            />
                        </div>
                        {/* Decorative elements */}
                        <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gold/10 rounded-full blur-2xl"></div>
                        <div className="absolute -top-6 -left-6 w-32 h-32 bg-gold/10 rounded-full blur-2xl"></div>
                    </div>

                    {/* Text Content */}
                    <div className="space-y-6 animate-slide-left">
                        <h2 className="text-3xl font-serif font-bold text-gold mb-4">
                            Excellence in Everything We Do
                        </h2>
                        <p className="text-gray-300 leading-relaxed text-lg">
                            With over 15 years of experience in the luxury real estate market, I have built a reputation for integrity, transparency, and results. My mission is to make your property journey as seamless and rewarding as possible.
                        </p>
                        <p className="text-gray-300 leading-relaxed text-lg">
                            Whether you are buying your dream home, selling a prized asset, or looking for a lucrative investment, I bring a wealth of market knowledge and a personalized approach to every transaction.
                        </p>

                        <div className="grid grid-cols-2 gap-6 mt-8">
                            <div className="p-4 rounded-lg bg-navy-light/50 border border-gold/10">
                                <h3 className="text-gold font-bold text-xl mb-1">500+</h3>
                                <p className="text-sm text-gray-400">Properties Sold</p>
                            </div>
                            <div className="p-4 rounded-lg bg-navy-light/50 border border-gold/10">
                                <h3 className="text-gold font-bold text-xl mb-1">98%</h3>
                                <p className="text-sm text-gray-400">Client Satisfaction</p>
                            </div>
                        </div>

                        <div className="pt-6">
                            <Link to="/contact" className="inline-block bg-gold hover:bg-white text-navy font-semibold px-8 py-3 rounded-full transition-all duration-300">
                                Get in Touch
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Values Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        {
                            title: "Trusted Deals",
                            desc: "Every transaction is handled with the utmost transparency and integrity."
                        },
                        {
                            title: "Market Knowledge",
                            desc: "Deep understanding of local trends to give you the competitive edge."
                        },
                        {
                            title: "Client First",
                            desc: "Your needs and goals are always my top priority."
                        }
                    ].map((value, idx) => (
                        <div key={idx} className="bg-navy-light p-8 rounded-xl border border-gold/10 hover:border-gold/30 transition-all duration-300">
                            <h3 className="text-xl font-bold text-gold mb-3">{value.title}</h3>
                            <p className="text-gray-400">{value.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default About;
