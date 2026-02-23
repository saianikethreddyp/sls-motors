import React from 'react';
import { Phone, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const CTAStrip = () => {
    return (
        <section className="bg-primary py-20 relative overflow-hidden">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-black/10 skew-x-12 transform translate-x-20 z-0"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/80 to-transparent z-10"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 flex flex-col md:flex-row items-center justify-between text-white">
                <div className="mb-6 md:mb-0">
                    <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4">
                        Can't Find What You're Looking For?
                    </h2>
                    <p className="text-lg opacity-90 max-w-2xl">
                        Our experts can help you identify and source the exact part for your vehicle. We have thousands of parts in stock, ready to ship.
                    </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                    <a
                        href="tel:+919100042299"
                        className="bg-white text-primary px-8 py-4 rounded-full font-bold flex items-center justify-center space-x-2 hover:bg-gray-100 transition-colors shadow-lg"
                    >
                        <Phone className="w-5 h-5" />
                        <span>Call +91 91000 42299</span>
                    </a>
                    <a
                        href="/contact"
                        className="bg-transparent border-2 border-white px-8 py-4 rounded-full font-bold flex items-center justify-center space-x-2 hover:bg-white/10 transition-colors text-white"
                    >
                        <span>Contact Us</span>
                        <ArrowRight className="w-5 h-5" />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default CTAStrip;
