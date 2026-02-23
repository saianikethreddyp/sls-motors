import React from 'react';
import { Wrench, Droplet, Settings, ChevronRight, ArrowRight, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

import castrolLogo from '../assets/castrol.svg';
import shellLogo from '../assets/shell.svg';
import mobilLogo from '../assets/mobil.svg';
import boschLogo from '../assets/bosch.svg';
import motulLogo from '../assets/motul.svg';
import tataLogo from '../assets/tata.svg';
import mahindraLogo from '../assets/mahindra.svg';

const Products = () => {
    const logos = [
        { src: castrolLogo, alt: "Castrol" },
        { src: shellLogo, alt: "Shell" },
        { src: mobilLogo, alt: "Mobil" },
        { src: boschLogo, alt: "Bosch" },
        { src: motulLogo, alt: "Motul" },
        { src: tataLogo, alt: "Tata Motors" },
        { src: mahindraLogo, alt: "Mahindra" }
    ];

    const categories = [
        {
            title: "Spare Parts",
            icon: <Settings className="w-6 h-6 text-white" />,
            image: "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            description: "Engine components, braking systems, suspension parts, and more.",
            items: ["Engine Components", "Brake Systems", "Suspension Parts"]
        },
        {
            title: "Lubricants & Oils",
            icon: <Droplet className="w-6 h-6 text-white" />,
            image: "https://images.unsplash.com/photo-1532588213355-52317771cce6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            description: "High-performance engine oils, coolants, and fluids for all vehicles.",
            items: ["Engine Oil", "Brake Fluid", "Transmission Fluid"]
        },
        {
            title: "Accessories",
            icon: <Wrench className="w-6 h-6 text-white" />,
            image: "https://images.unsplash.com/photo-1625047509168-a7026f36de04?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            description: "Car care kits, tools, and interior accessories to upgrade your ride.",
            items: ["Car Care Kits", "Tools", "Interior Accessories"]
        }
    ];

    return (
        <section id="products" className="py-24 bg-white relative overflow-hidden">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gray-50/50 skew-x-12 transform translate-x-20 z-0"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div className="max-w-2xl">
                        <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2 block">Our Catalog</span>
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 font-heading leading-tight">
                            Premium Auto <br />
                            parts for every need.
                        </h2>
                    </div>
                    <div>
                        <Link
                            to="/products"
                            className="group inline-flex items-center text-lg font-semibold text-gray-900 hover:text-primary transition-colors"
                        >
                            View All Categories
                            <div className="ml-2 w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                                <ArrowRight className="w-5 h-5" />
                            </div>
                        </Link>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {categories.map((category, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-500"
                        >
                            <div className="relative h-64 overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10"></div>
                                <img
                                    src={category.image}
                                    alt={category.title}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute bottom-6 left-6 z-20">
                                    <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center mb-4 shadow-lg shadow-primary/30 group-hover:scale-105 transition-transform">
                                        {category.icon}
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-primary-light transition-colors">{category.title}</h3>
                                    <p className="text-gray-300 text-sm line-clamp-2">{category.description}</p>
                                </div>
                            </div>

                            <div className="p-6">
                                <ul className="space-y-3 mb-6">
                                    {category.items.map((item, i) => (
                                        <li key={i} className="flex items-center text-gray-600 group-hover:translate-x-1 transition-transform duration-300" style={{ transitionDelay: `${i * 50}ms` }}>
                                            <div className="w-1.5 h-1.5 rounded-full bg-primary mr-3"></div>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                                <div className="pt-4 border-t border-gray-100">
                                    <Link to="/products" className="flex items-center justify-between text-sm font-bold text-gray-900 uppercase tracking-wider group-hover:text-primary transition-colors">
                                        Explore Category
                                        <ChevronRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Brands Section Refined - Infinite Slider */}
                <div className="mt-24 pt-12 border-t border-gray-200 overflow-hidden relative">
                    <p className="text-center text-gray-400 font-semibold tracking-widest text-sm mb-10 uppercase">Trusted By Mechanics & Owners</p>

                    <div className="flex w-full overflow-hidden mask-fade-sides">
                        <motion.div
                            className="flex items-center gap-16 min-w-max pr-16"
                            animate={{ x: "-50%" }}
                            transition={{
                                repeat: Infinity,
                                ease: "linear",
                                duration: 20
                            }}
                        >
                            {/* First Set of Logos */}
                            {logos.map((logo, index) => (
                                <img
                                    key={`logo-1-${index}`}
                                    src={logo.src}
                                    alt={logo.alt}
                                    className="h-16 w-32 object-contain hover:scale-110 transition-transform duration-300"
                                />
                            ))}
                            {/* Duplicate Set for Seamless Loop */}
                            {logos.map((logo, index) => (
                                <img
                                    key={`logo-2-${index}`}
                                    src={logo.src}
                                    alt={logo.alt}
                                    className="h-16 w-32 object-contain hover:scale-110 transition-transform duration-300"
                                />
                            ))}
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Products;
