import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <section id="home" className="relative h-screen min-h-[700px] flex items-center overflow-hidden bg-slate-900">
            {/* Background Image with Parallax Effect could be added here */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80"
                    alt="Luxury Car Detail"
                    className="w-full h-full object-cover object-[60%] lg:object-right opacity-50 lg:opacity-40 transition-opacity duration-700"
                />
                {/* Responsive Gradients: Vertical for mobile legibility, Horizontal for desktop */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/50 to-transparent lg:bg-gradient-to-r lg:from-black lg:via-black/80 lg:to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80 lg:opacity-100"></div>
            </div>

            <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.6 }}
                            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm font-medium mb-6"
                        >
                            <Star className="w-4 h-4 text-primary" fill="currentColor" />
                            <span>#1 Automotive Parts Supplier in Hyderabad</span>
                        </motion.div>

                        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight font-heading">
                            Performance <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-red-500 to-orange-500">
                                Redefined.
                            </span>
                        </h1>

                        <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-lg leading-relaxed">
                            Upgrade your drive with premium spare parts and high-performance lubricants. Genuine quality guaranteed for every mile.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link
                                to="/products"
                                className="group bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center transition-all shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-1"
                            >
                                Shop Parts
                                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <a
                                href="#contact"
                                className="group bg-white/5 hover:bg-white/10 backdrop-blur-md text-white border border-white/10 px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center transition-all hover:-translate-y-1"
                            >
                                Contact Us
                            </a>
                        </div>

                        <div className="mt-12 flex items-center gap-8 text-gray-400">
                            <div>
                                <p className="text-3xl font-bold text-white">5k+</p>
                                <p className="text-sm">Parts Sold</p>
                            </div>
                            <div className="w-px h-10 bg-white/10"></div>
                            <div>
                                <p className="text-3xl font-bold text-white">100%</p>
                                <p className="text-sm">Genuine</p>
                            </div>
                            <div className="w-px h-10 bg-white/10"></div>
                            <div>
                                <p className="text-3xl font-bold text-white">24/7</p>
                                <p className="text-sm">Support</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 1, repeat: Infinity, repeatType: "reverse" }}
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white/50"
            >
                <ChevronDown className="w-8 h-8" />
            </motion.div>
        </section>
    );
};

export default Hero;
