import React from 'react';
import { Wrench, Droplet, Settings, ChevronRight } from 'lucide-react';

const Products = () => {
    const categories = [
        {
            title: "Spare Parts",
            icon: <Settings className="w-8 h-8 text-white" />,
            image: "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            items: ["Engine Components", "Brake Systems", "Suspension Parts", "Electricals", "Filters"]
        },
        {
            title: "Lubricants & Oils",
            icon: <Droplet className="w-8 h-8 text-white" />,
            image: "https://images.unsplash.com/photo-1532588213355-52317771cce6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            items: ["Engine Oil", "Brake Fluid", "Transmission Fluid", "Coolants", "Greases"]
        },
        {
            title: "Accessories",
            icon: <Wrench className="w-8 h-8 text-white" />,
            image: "https://images.unsplash.com/photo-1625047509168-a7026f36de04?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            items: ["Car Care Kits", "Tools", "Interior Accessories", "Lights", "Wipers"]
        }
    ];

    return (
        <section id="products" className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Products</h2>
                    <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
                    <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
                        Explore our comprehensive range of high-quality automotive products designed to keep your vehicle in peak condition.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {categories.map((category, index) => (
                        <div key={index} className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
                            <div className="relative h-48 overflow-hidden">
                                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors z-10"></div>
                                <img
                                    src={category.image}
                                    alt={category.title}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute top-4 right-4 bg-primary p-2 rounded-lg z-20">
                                    {category.icon}
                                </div>
                            </div>

                            <div className="p-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-4">{category.title}</h3>
                                <ul className="space-y-2 mb-6">
                                    {category.items.map((item, i) => (
                                        <li key={i} className="flex items-center text-gray-600">
                                            <ChevronRight className="w-4 h-4 text-primary mr-2" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                                <a href="#contact" className="inline-flex items-center text-primary font-semibold hover:text-primary-dark transition-colors">
                                    Inquire Now <ChevronRight className="w-4 h-4 ml-1" />
                                </a>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Brands Section */}
                <div className="mt-20">
                    <p className="text-center text-gray-500 font-medium mb-8">WE DEAL WITH TOP BRANDS</p>
                    <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                        {/* Using text placeholders for brands as requested, styled to look like logos */}
                        <span className="text-2xl font-bold text-gray-800">CASTROL</span>
                        <span className="text-2xl font-bold text-gray-800">SHELL</span>
                        <span className="text-2xl font-bold text-gray-800">MOBIL</span>
                        <span className="text-2xl font-bold text-gray-800">BOSCH</span>
                        <span className="text-2xl font-bold text-gray-800">MOTUL</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Products;
