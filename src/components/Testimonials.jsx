import React, { useRef, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
    const reviews = [
        {
            id: 1,
            name: "Rajesh Kumar",
            role: "Car Owner",
            content: "Excellent service! I found genuine spare parts for my Swift Dzire at very reasonable prices. The staff is knowledgeable and helpful.",
            rating: 5,
            image: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=100&h=100&fit=crop&q=80"
        },
        {
            id: 2,
            name: "Suresh Reddy",
            role: "Mechanic",
            content: "I have been buying parts from SLS Motors for 5 years. Always genuine quality. My customers are happy with the performance.",
            rating: 5,
            image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop&q=80"
        },
        {
            id: 3,
            name: "Anita Sharma",
            role: "Daily Commuter",
            content: "Quick delivery and great support. They helped me identify the right engine oil for my car. Highly recommended!",
            rating: 4,
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&q=80"
        },
        {
            id: 4,
            name: "Venkat Rao",
            role: "Taxi Fleet Owner",
            content: "Best place for bulk orders. Maintenance costs for my fleet have gone down since I started using their recommended lubricants.",
            rating: 5,
            image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&q=80"
        },
        {
            id: 5,
            name: "Karthik Nair",
            role: "Car Enthusiast",
            content: "Found rare parts for my modified Polo GT here. These guys know their stuff and source parts very quickly.",
            rating: 5,
            image: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&h=100&fit=crop&q=80"
        },
        {
            id: 6,
            name: "Priya Desai",
            role: "Car Owner",
            content: "Very transparent pricing and genuine products. I don't trust local shops anymore, only SLS Motors.",
            rating: 5,
            image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop&q=80"
        }
    ];

    // Duplicate reviews for seamless infinite loop
    const carouselItems = [...reviews, ...reviews];

    return (
        <section className="py-24 bg-slate-900 relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2 block">Testimonials</span>
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 font-heading">
                        Trusted by Thousands <br /> of Indian Drivers
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        Don't just take our word for it. Here is what our customers from Hyderabad and across India have to say.
                    </p>
                </div>

                <div className="relative w-full overflow-hidden mask-linear-fade">
                    {/* Gradient Masks for edges */}
                    <div className="absolute top-0 left-0 h-full w-20 bg-gradient-to-r from-slate-900 to-transparent z-20"></div>
                    <div className="absolute top-0 right-0 h-full w-20 bg-gradient-to-l from-slate-900 to-transparent z-20"></div>

                    <div className="flex animate-scroll-left hover:pause">
                        {carouselItems.map((review, index) => (
                            <div
                                key={`${review.id}-${index}`}
                                className="flex-shrink-0 w-[350px] mx-4"
                            >
                                <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-2xl border border-white/10 h-full hover:bg-slate-800 transition-colors duration-300">
                                    <div className="flex items-center justify-between mb-6">
                                        <div className="flex items-center gap-4">
                                            <img
                                                src={review.image}
                                                alt={review.name}
                                                className="w-12 h-12 rounded-full object-cover border-2 border-primary"
                                            />
                                            <div>
                                                <h4 className="text-white font-bold">{review.name}</h4>
                                                <span className="text-gray-400 text-xs uppercase tracking-wide">{review.role}</span>
                                            </div>
                                        </div>
                                        <Quote className="text-primary/20 w-8 h-8 rotate-180" />
                                    </div>

                                    <div className="flex mb-4">
                                        {[...Array(5)].map((_, i) => (
                                            <Star
                                                key={i}
                                                className={`w-4 h-4 ${i < review.rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-600'}`}
                                            />
                                        ))}
                                    </div>

                                    <p className="text-gray-300 italic leading-relaxed">
                                        "{review.content}"
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Custom Animation Style */}
            <style jsx>{`
                .mask-linear-fade {
                    mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
                    -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
                }
                @keyframes scroll-left {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(calc(-350px * ${reviews.length} - 32px * ${reviews.length})); } /* Width + Margin */
                }
                .animate-scroll-left {
                    animation: scroll-left 40s linear infinite;
                }
                .hover\\:pause:hover {
                    animation-play-state: paused;
                }
            `}</style>
        </section>
    );
};

export default Testimonials;
