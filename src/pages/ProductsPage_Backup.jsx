import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShoppingCart, Star, ShieldCheck, Truck, Tag, Wrench, Battery, Droplet, Car, Zap, FileText } from 'lucide-react';
import SEO from '../components/SEO';

const products = [
    // Periodic Maintenance (Engine Oils & Filters)
    { id: 1, name: "Shell Helix Ultra 5W-40 (4L)", service: "Periodic Maintenance", price: "₹3,200", rating: 4.8, image: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=800", description: "Advanced full synthetic engine oil for superior performance.", genuine: true },
    { id: 101, name: "Castrol Magnatec 5W-30 (3.5L)", service: "Periodic Maintenance", price: "₹2,150", rating: 4.7, image: "https://images.unsplash.com/photo-1626154628469-808479904269?auto=format&fit=crop&q=80&w=800", description: "Cling-on molecules protect engine from start-up wear.", genuine: true },
    { id: 102, name: "Genuine Oil Filter (Maruti/Hyundai)", service: "Periodic Maintenance", price: "₹350", rating: 4.9, image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=800", description: "High-efficiency filtration for cleaner oil circulation.", genuine: true },
    { id: 3, name: "High-Flow Air Filter", service: "Periodic Maintenance", price: "₹899", rating: 4.7, image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=800", description: "Improved airflow for better acceleration and fuel efficiency.", genuine: false },
    { id: 7, name: "Premium Wiper Blades (Pair)", service: "Periodic Maintenance", price: "₹750", rating: 4.5, image: "https://images.unsplash.com/photo-1585822765582-843812857755?auto=format&fit=crop&q=80&w=800", description: "Streak-free wiping for clear visibility in rain.", genuine: false },

    // Braking System (Pads, Fluids, Discs)
    { id: 2, name: "Ceramic Brake Pads (Front Set)", service: "Braking System", price: "₹3,200", rating: 4.9, image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=800", description: "Low dust, low noise, high stopping power.", genuine: true },
    { id: 201, name: "Brake Fluid DOT 4 (500ml)", service: "Braking System", price: "₹450", rating: 4.8, image: "https://images.unsplash.com/photo-1626154628469-808479904269?auto=format&fit=crop&q=80&w=800", description: "Heavy-duty brake fluid for high temperature resistance.", genuine: true },
    { id: 202, name: "Vented Brake Disc Rotor", service: "Braking System", price: "₹2,800", rating: 4.7, image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=800", description: "Premium iron alloy for heat dissipation and durability.", genuine: true },

    // Clutch & Transmission
    { id: 12, name: "Heavy Duty Clutch Kit", service: "Clutch & Transmission", price: "₹6,200", rating: 4.7, image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=800", description: "Complete kit with pressure plate, disc, and release bearing.", genuine: true },
    { id: 301, name: "Manual Transmission Fluid 75W-90", service: "Clutch & Transmission", price: "₹850", rating: 4.6, image: "https://images.unsplash.com/photo-1532588213355-52317771cce6?auto=format&fit=crop&q=80&w=800", description: "Smooth shifting and gear protection.", genuine: true },

    // Suspension & Steering
    { id: 401, name: "Gas Filled Shock Absorber (Front)", service: "Suspension & Steering", price: "₹2,800", rating: 4.8, image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=800", description: "Restore factory ride comfort and handling.", genuine: true },
    { id: 402, name: "Stabilizer Link Rods (Pair)", service: "Suspension & Steering", price: "₹1,200", rating: 4.5, image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=800", description: "Eliminate clunking noises over bumps.", genuine: true },

    // Electricals & Vision
    { id: 4, name: "Iridium Spark Plugs (Set of 4)", service: "Electricals & Vision", price: "₹1,800", rating: 4.9, image: "https://plus.unsplash.com/premium_photo-1664302152996-38448ea92d83?auto=format&fit=crop&q=80&w=800", description: "Better ignition, improved mileage, and longer life.", genuine: true },
    { id: 6, name: "Maintenance Free Battery 12V 45Ah", service: "Electricals & Vision", price: "₹4,500", rating: 4.8, image: "https://images.unsplash.com/photo-1625047509168-a7026f36de04?auto=format&fit=crop&q=80&w=800", description: "Reliable starting power with 48-month warranty.", genuine: true },
    { id: 8, name: "LED Headlight Bulbs H4 (6000K)", service: "Electricals & Vision", price: "₹2,200", rating: 4.7, image: "https://images.unsplash.com/photo-1456086272160-b28b380aa9bc?auto=format&fit=crop&q=80&w=800", description: "300% brighter than halogen for night safety.", genuine: false },

    // Car Care & Body
    { id: 5, name: "All-Season Coolant (3L)", service: "Car Care & Body", price: "₹650", rating: 4.6, image: "https://images.unsplash.com/photo-1626154628469-808479904269?auto=format&fit=crop&q=80&w=800", description: "Anti-freeze and anti-boil protection for radiator.", genuine: true },
    { id: 10, name: "Premium Car Wash Shampoo (1L)", service: "Car Care & Body", price: "₹450", rating: 4.8, image: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&q=80&w=800", description: "pH balanced foam for scratch-free cleaning.", genuine: false },
    { id: 9, name: "Leather Seat Covers (Universal)", service: "Car Care & Body", price: "₹4,500", rating: 4.6, image: "https://images.unsplash.com/photo-1652509525608-6b432dedd7e3?auto=format&fit=crop&q=80&w=800", description: "Luxury feel and easy to clean interior upgrade.", genuine: false },
    { id: 11, name: "Professional Tool Kit (50 pcs)", service: "Car Care & Body", price: "₹3,999", rating: 4.9, image: "https://images.unsplash.com/photo-1530124566582-7772d1767df5?auto=format&fit=crop&q=80&w=800", description: "Essential tools for DIY repairs.", genuine: false },
];

const serviceCategories = [
    { name: "All Services", icon: <Wrench className="w-5 h-5" /> },
    { name: "Periodic Maintenance", icon: <Droplet className="w-5 h-5" />, desc: "Engine Oil, Filters, Wipers" },
    { name: "Braking System", icon: <DiscIcon className="w-5 h-5" />, desc: "Pads, Discs, Fluid" }, // Custom Icon below
    { name: "Clutch & Transmission", icon: <Zap className="w-5 h-5" />, desc: "Clutch Plate, Gear Oil" },
    { name: "Suspension & Steering", icon: <Car className="w-5 h-5" />, desc: "Shocks, Arms, Link Rods" },
    { name: "Electricals & Vision", icon: <Battery className="w-5 h-5" />, desc: "Battery, Plugs, Lights" },
    { name: "Car Care & Body", icon: <ShieldCheck className="w-5 h-5" />, desc: "Coolant, Polish, Tools" },
];

// Helper Icon for Disc Brake
const DiscIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="3"></circle></svg>
);

const ProductsPage = () => {
    const [activeService, setActiveService] = useState("All Services");
    const [searchQuery, setSearchQuery] = useState("");

    const filteredProducts = products.filter(product => {
        const matchesService = activeService === "All Services" || product.service === activeService;
        const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            product.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesService && matchesSearch;
    });

    return (
        <div className="bg-gray-50 min-h-screen pt-20">
            <SEO
                title="Service Parts Catalog - SLS Motors"
                description="Browse genuine spare parts by service category: Maintenance, Brakes, Suspension, Clutch, Electricals, and Body Parts."
                keywords="car service parts, brake pads price, engine oil change kit, clutch plate replacement cost, suspension parts india"
                canonical="https://slsmotors.in/products"
            />

            {/* Extended Header with Service Focus */}
            <div className="bg-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
                {/* Abstract shape */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>

                <div className="relative max-w-7xl mx-auto text-center z-10">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="text-4xl md:text-6xl font-bold mb-6 font-heading tracking-tight"
                    >
                        Service <span className="text-primary">Catalog</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed"
                    >
                        Select a service category below to find the exact genuine parts required for your vehicle's maintenance or repair.
                    </motion.p>

                    {/* Search Bar */}
                    <div className="max-w-xl mx-auto relative group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none z-10">
                            <Search className="h-5 w-5 text-gray-400 group-focus-within:text-primary transition-colors" />
                        </div>
                        <input
                            type="text"
                            placeholder="Find parts by name (e.g. '5W-30', 'Brake Pads')..."
                            className="block w-full pl-12 pr-4 py-4 border-2 border-transparent focus:border-primary rounded-xl leading-5 bg-white/10 backdrop-blur-md text-white placeholder-gray-400 focus:outline-none focus:bg-white/20 shadow-xl transition-all"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10 -mt-8">
                {/* Service Categories Filter - Horizontal Scrollable on Mobile */}
                <div className="bg-white rounded-2xl shadow-xl p-2 mb-12 border border-gray-100 overflow-x-auto">
                    <div className="flex space-x-2 md:justify-center min-w-max px-2">
                        {serviceCategories.map((cat, index) => (
                            <button
                                key={index}
                                onClick={() => setActiveService(cat.name)}
                                className={`flex items-center space-x-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-300 whitespace-nowrap ${activeService === cat.name
                                        ? 'bg-slate-900 text-white shadow-lg scale-105'
                                        : 'bg-transparent text-gray-600 hover:bg-gray-100 hover:text-primary'
                                    }`}
                            >
                                {cat.icon}
                                <span>{cat.name}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Active Category Description */}
                {activeService !== "All Services" && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="mb-8 p-6 bg-blue-50/50 border border-blue-100 rounded-xl"
                    >
                        <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                            {serviceCategories.find(c => c.name === activeService)?.icon}
                            {activeService}
                        </h3>
                        <p className="text-gray-600 mt-2">
                            Showing bundled parts and components specifically dealing with
                            <span className="font-semibold text-primary"> {serviceCategories.find(c => c.name === activeService)?.desc}</span>.
                        </p>
                    </motion.div>
                )}

                {/* Products Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    <AnimatePresence mode='popLayout'>
                        {filteredProducts.map((product) => (
                            <motion.div
                                key={product.id}
                                layout
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.2 }}
                                className="bg-white rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 group border border-gray-100 flex flex-col h-full ring-1 ring-gray-100 hover:ring-primary/20"
                            >
                                <div className="relative h-56 overflow-hidden bg-gray-50">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                                    />
                                    {/* Service Badge */}
                                    <div className="absolute top-3 left-3 bg-slate-900/90 backdrop-blur-md px-3 py-1 rounded-lg text-[10px] font-bold text-white uppercase tracking-wider shadow-sm flex items-center gap-1">
                                        <FileText className="w-3 h-3" />
                                        {product.service.split(' ')[0]}
                                    </div>

                                    {/* Genuine Badge */}
                                    {product.genuine && (
                                        <div className="absolute bottom-3 left-3 bg-green-500/90 backdrop-blur-md px-2 py-1 rounded text-[10px] font-bold text-white shadow-sm flex items-center gap-1">
                                            <ShieldCheck className="w-3 h-3" />
                                            Genuine Part
                                        </div>
                                    )}

                                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm p-1.5 rounded-full text-yellow-500 shadow-sm flex items-center gap-1">
                                        <Star className="w-3.5 h-3.5 fill-current" />
                                        <span className="text-xs font-bold text-gray-800">{product.rating}</span>
                                    </div>
                                </div>

                                <div className="p-5 flex-grow flex flex-col justify-between">
                                    <div className="mb-4">
                                        <h3 className="text-lg font-bold text-gray-900 mb-2 leading-tight group-hover:text-primary transition-colors">
                                            {product.name}
                                        </h3>
                                        <p className="text-gray-500 text-sm line-clamp-3 leading-relaxed">
                                            {product.description}
                                        </p>
                                    </div>

                                    <div className="mt-auto pt-4 border-t border-dashed border-gray-200">
                                        <div className="flex items-center justify-between mb-4">
                                            <span className="text-2xl font-bold text-slate-900">{product.price}</span>
                                            {product.genuine && (
                                                <span className="text-[10px] text-green-600 bg-green-50 px-2 py-0.5 rounded border border-green-100">In Stock</span>
                                            )}
                                        </div>

                                        <button className="w-full bg-slate-900 text-white py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 hover:bg-primary transition-colors group-hover:shadow-lg active:scale-95 duration-200">
                                            <ShoppingCart className="w-4 h-4" />
                                            Add to Cart
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {filteredProducts.length === 0 && (
                    <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
                        <div className="bg-gray-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Search className="w-10 h-10 text-gray-400" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900">No parts found matching your criteria</h3>
                        <p className="text-gray-500 mt-2 max-w-md mx-auto">We couldn't find any items in <span className="font-semibold text-primary">{activeService}</span> matching "<span className="italic">{searchQuery}</span>".</p>
                        <button
                            onClick={() => { setActiveService("All Services"); setSearchQuery(""); }}
                            className="mt-8 px-6 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 hover:border-gray-400 transition-colors"
                        >
                            Reset Catalog
                        </button>
                    </div>
                )}

                {/* Trust Badges Footer */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 pt-12 border-t border-gray-200">
                    <div className="flex items-center justify-center gap-4 text-center md:text-left group cursor-default">
                        <div className="bg-primary/5 p-4 rounded-2xl text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                            <ShieldCheck className="w-8 h-8" />
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-900 text-lg">100% Genuine</h4>
                            <p className="text-sm text-gray-500">Authentic manufacturer parts</p>
                        </div>
                    </div>
                    <div className="flex items-center justify-center gap-4 text-center md:text-left group cursor-default">
                        <div className="bg-primary/5 p-4 rounded-2xl text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                            <Truck className="w-8 h-8" />
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-900 text-lg">Fast Delivery</h4>
                            <p className="text-sm text-gray-500">Across Hyderabad & nearby</p>
                        </div>
                    </div>
                    <div className="flex items-center justify-center gap-4 text-center md:text-left group cursor-default">
                        <div className="bg-primary/5 p-4 rounded-2xl text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                            <Tag className="w-8 h-8" />
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-900 text-lg">Best Prices</h4>
                            <p className="text-sm text-gray-500">Competitive market rates</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductsPage;
