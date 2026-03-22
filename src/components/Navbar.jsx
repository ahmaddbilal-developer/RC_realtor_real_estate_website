import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/logo.png';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu when route changes
    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [location]);

    const isActive = (path) => {
        return location.pathname === path ? 'text-gold' : '';
    };

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || location.pathname !== '/'
                    ? 'bg-navy shadow-lg py-2 md:py-3'
                    : 'bg-transparent py-4 md:py-6'
                }`}
        >
            <div className="container mx-auto px-4 lg:px-8">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <div className="flex items-center">
                        <Link to="/">
                            <img
                                src={logo}
                                alt="RIZWAN CHAUDHARY Realtor"
                                className="h-12 sm:h-16 md:h-20 lg:h-24 xl:h-28 w-auto object-contain"
                            />
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center space-x-2">
                        {[
                            { name: 'Home', path: '/' },
                            { name: 'Properties', path: '/properties' },
                            { name: 'Services', path: '/services' },
                            { name: 'About', path: '/about' },
                            { name: 'Contact', path: '/contact' }
                        ].map((item) => (
                            <Link
                                key={item.name}
                                to={item.path}
                                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:text-gold ${location.pathname === item.path
                                        ? 'text-gold'
                                        : (isScrolled || location.pathname !== '/' ? 'text-white' : 'text-white')
                                    }`}
                            >
                                {item.name}
                            </Link>
                        ))}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="lg:hidden text-white focus:outline-none"
                        aria-label="Toggle menu"
                    >
                        <div className="w-6 h-5 flex flex-col justify-between">
                            <span
                                className={`block h-0.5 bg-gold transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''
                                    }`}
                            ></span>
                            <span
                                className={`block h-0.5 bg-gold transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''
                                    }`}
                            ></span>
                            <span
                                className={`block h-0.5 bg-gold transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
                                    }`}
                            ></span>
                        </div>
                    </button>
                </div>

                {/* Mobile Menu */}
                <div
                    className={`lg:hidden overflow-hidden transition-all duration-300 ${isMobileMenuOpen ? 'max-h-96 mt-6' : 'max-h-0'
                        }`}
                >
                    <div className="flex flex-col space-y-3 bg-navy-light/95 backdrop-blur-lg rounded-2xl p-6">
                        {[
                            { name: 'Home', path: '/' },
                            { name: 'Properties', path: '/properties' },
                            { name: 'Services', path: '/services' },
                            { name: 'About', path: '/about' },
                            { name: 'Contact', path: '/contact' }
                        ].map((item) => (
                            <Link
                                key={item.name}
                                to={item.path}
                                className={`text-left py-3 px-4 rounded-lg hover:bg-white/10 transition-all duration-300 font-medium hover:text-gold ${location.pathname === item.path ? 'text-gold' : 'text-beige'
                                    }`}
                            >
                                {item.name}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
