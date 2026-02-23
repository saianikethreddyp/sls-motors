import React from 'react';
import { ShieldCheck, Clock, Tag, Headset } from 'lucide-react';
import { motion } from 'framer-motion';

const WhyChooseUs = () => {
    const features = [
        {
            icon: <ShieldCheck className="w-10 h-10 text-primary" />,
            title: "100% Genuine Parts",
            description: "We source directly from manufacturers to ensure authenticity and quality for every component."
        },
        {
            icon: <Tag className="w-10 h-10 text-primary" />,
            title: "Best Prices",
            description: "Get competitive pricing on all spare parts without compromising on quality or performance."
        },
        {
            icon: <Clock className="w-10 h-10 text-primary" />,
            title: "Fast Delivery",
            description: "Quick dispatch and reliable shipping across Hyderabad and India to get you back on the road."
        },
        {
            icon: <Headset className="w-10 h-10 text-primary" />,
            title: "Expert Support",
            description: "Our team of automobile experts is ready to help you find the exact part you need."
        }
    ];

    return (
        <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2 block">Why Choose Us</span>
                    <h2 className="text-3xl md:text-5xl font-bold text-gray-900 font-heading">
                        We Drive Excellence
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 group"
                        >
                            <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                            <p className="text-gray-600 leading-relaxed text-sm">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
