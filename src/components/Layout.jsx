import React, { useState, useEffect } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { Menu, X, Phone, MapPin, Mail, Facebook, Instagram, Twitter } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = (href) => {
        setIsOpen(false);
        if (href.startsWith('#')) {
            if (location.pathname !== '/') {
                navigate('/');
                setTimeout(() => {
                    const element = document.querySelector(href);
                    if (element) element.scrollIntoView({ behavior: 'smooth' });
                }, 100);
            } else {
                const element = document.querySelector(href);
                if (element) element.scrollIntoView({ behavior: 'smooth' });
            }
        } else {
            navigate(href);
        }
    };

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'About', href: '#about' },
        { name: 'All Products', href: '/products' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-500 ease-in-out ${scrolled
            ? 'bg-white/90 backdrop-blur-xl shadow-glass py-3'
            : 'bg-gradient-to-b from-black/80 to-transparent py-5'
            }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    <div className="flex items-center flex-shrink-0">
                        <Link to="/" className="flex items-center gap-3 group">
                            <div className="bg-white p-1.5 rounded-xl shadow-sm">
                                <img src="/logo.png" alt="SLS Motors Logo" className="h-12 w-auto object-contain" />
                            </div>
                            <div className={`flex flex-col ${scrolled ? 'text-gray-900' : 'text-white'}`}>
                                <span className="text-2xl font-bold font-heading leading-none tracking-tight group-hover:text-primary transition-colors">MOTORS</span>
                                <span className="text-[10px] font-semibold tracking-[0.2em] opacity-70">GENUINE AUTO PARTS</span>
                            </div>
                        </Link>
                    </div>

                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <button
                                key={link.name}
                                onClick={() => handleNavClick(link.href)}
                                className={`text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 relative after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-0.5 after:bottom-0 after:left-0 after:bg-primary after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left ${scrolled
                                    ? 'text-gray-700 hover:text-primary'
                                    : location.pathname === '/' && !scrolled
                                        ? 'text-white/90 hover:text-white'
                                        : 'text-gray-900 hover:text-primary'
                                    }`}
                            >
                                {link.name}
                            </button>
                        ))}
                        <a
                            href="tel:+919100042299"
                            className="bg-primary hover:bg-primary-dark text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-primary/30 flex items-center transition-all hover:scale-105 active:scale-95"
                        >
                            <Phone className="w-4 h-4 mr-2" />
                            <span>+91 91000 42299</span>
                        </a>
                    </div>

                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className={`p-2 rounded-lg transition-colors ${scrolled ? 'text-gray-900 hover:bg-gray-100' : 'text-white hover:bg-white/10'
                                }`}
                        >
                            {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {isOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-2xl border-t border-gray-100 animate-in slide-in-from-top-5 duration-200">
                    <div className="px-5 pt-4 pb-8 space-y-3">
                        {navLinks.map((link) => (
                            <button
                                key={link.name}
                                onClick={() => handleNavClick(link.href)}
                                className="text-gray-600 hover:text-primary hover:bg-gray-50 block px-4 py-3 rounded-xl text-lg font-medium w-full text-left transition-all active:scale-[0.98]"
                            >
                                {link.name}
                            </button>
                        ))}
                        <div className="pt-4 mt-4 border-t border-gray-100">
                            <a
                                href="tel:+919100042299"
                                className="bg-primary text-white block w-full text-center py-4 rounded-xl text-lg font-bold shadow-lg shadow-primary/20 active:scale-[0.98] transition-transform"
                            >
                                Call Now
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white pt-12 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="bg-white p-1.5 rounded-lg">
                                <img src="/logo.png" alt="SLS Motors Logo" className="h-10 w-auto object-contain" />
                            </div>
                            <h3 className="text-2xl font-bold text-primary">SLS Motors</h3>
                        </div>
                        <p className="text-gray-400 mb-4">
                            Your trusted destination for genuine automobile spare parts and lubricants in Hyderabad.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-white transition-colors">
                                <Facebook className="w-6 h-6" />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors">
                                <Instagram className="w-6 h-6" />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors">
                                <Twitter className="w-6 h-6" />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            <li><Link to="/" className="text-gray-400 hover:text-white transition-colors">Home</Link></li>
                            <li><Link to="/" onClick={() => setTimeout(() => document.getElementById('about')?.scrollIntoView(), 100)} className="text-gray-400 hover:text-white transition-colors">About Us</Link></li>
                            <li><Link to="/products" className="text-gray-400 hover:text-white transition-colors">Products</Link></li>
                            <li><Link to="/" onClick={() => setTimeout(() => document.getElementById('contact')?.scrollIntoView(), 100)} className="text-gray-400 hover:text-white transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start">
                                <MapPin className="w-5 h-5 text-primary mr-3 mt-1" />
                                <span className="text-gray-400">
                                    #1-11-140, Opp. Kamineni Medical College, LB Nagar, Hyderabad - 500074
                                </span>
                            </li>
                            <li className="flex items-center">
                                <Phone className="w-5 h-5 text-primary mr-3" />
                                <div className="flex flex-col">
                                    <a href="tel:+919100042299" className="text-gray-400 hover:text-white">9100042299</a>
                                    <a href="tel:+919346864464" className="text-gray-400 hover:text-white">9346864464</a>
                                </div>
                            </li>
                            <li className="flex items-center">
                                <Mail className="w-5 h-5 text-primary mr-3" />
                                <a href="mailto:slsmotors.sls@gmail.com" className="text-gray-400 hover:text-white">
                                    slsmotors.sls@gmail.com
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400 text-sm">
                    <p>&copy; {new Date().getFullYear()} Sri Laxmi Sai Automobiles. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

const Layout = ({ children }) => {
    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow">
                {children}
            </main>
            <Footer />
        </div>
    );
};

export default Layout;
