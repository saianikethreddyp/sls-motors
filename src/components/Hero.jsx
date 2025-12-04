import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
    return (
        <section id="home" className="relative bg-gray-900 h-[600px] flex items-center overflow-hidden">
            {/* Background Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/40 z-10" />

            {/* Background Image - Using a placeholder for now, user can replace */}
            <div
                className="absolute inset-0 bg-cover bg-center z-0"
                style={{
                    backgroundImage: 'url("https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80")',
                }}
            />

            <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-2xl"
                >
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
                        Premium Auto Parts & <br />
                        <span className="text-primary">High-Performance</span> Lubricants
                    </h1>
                    <p className="text-lg text-gray-300 mb-8">
                        Your trusted partner for genuine spare parts and top-tier lubricants in Hyderabad.
                        Ensuring your vehicle runs smoother, longer.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <a
                            href="#products"
                            className="bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-md font-semibold flex items-center justify-center transition-all transform hover:scale-105"
                        >
                            Explore Products
                            <ArrowRight className="ml-2 w-5 h-5" />
                        </a>
                        <a
                            href="#contact"
                            className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/30 px-8 py-3 rounded-md font-semibold flex items-center justify-center transition-all"
                        >
                            Contact Us
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
