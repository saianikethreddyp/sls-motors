import React from 'react';
import { ShieldCheck, Award, Clock } from 'lucide-react';

const About = () => {
    const features = [
        {
            icon: <ShieldCheck className="w-12 h-12 text-primary" />,
            title: "Genuine Parts",
            description: "We stock only 100% authentic spare parts from trusted manufacturers to ensure your vehicle's longevity."
        },
        {
            icon: <Award className="w-12 h-12 text-primary" />,
            title: "Premium Quality",
            description: "Our lubricants and oils are selected for their superior performance and engine protection capabilities."
        },
        {
            icon: <Clock className="w-12 h-12 text-primary" />,
            title: "Reliable Service",
            description: "With years of experience, we provide expert advice and quick service to get you back on the road."
        }
    ];

    return (
        <section id="about" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">About SLS Motors</h2>
                    <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
                    <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
                        Sri Laxmi Sai Automobiles is your premier destination for high-quality automotive solutions in Hyderabad.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
                    <div className="relative">
                        <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/10 rounded-full z-0"></div>
                        <img
                            src="https://images.unsplash.com/photo-1487754180451-c456f719a1fc?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
                            alt="Auto Workshop"
                            className="relative z-10 rounded-lg shadow-xl w-full object-cover h-[400px]"
                        />
                        <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-gray-100 rounded-full z-0"></div>
                    </div>

                    <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">Driven by Excellence</h3>
                        <p className="text-gray-600 mb-6 leading-relaxed">
                            Founded by <strong>Naveen Reddy</strong>, SLS Motors has established itself as a trusted name in the automobile spare parts industry. We understand that your vehicle deserves the best, which is why we meticulously source our inventory to meet the highest standards of quality and performance.
                        </p>
                        <p className="text-gray-600 mb-6 leading-relaxed">
                            Located conveniently in LB Nagar, Hyderabad, we cater to a wide range of vehicles, providing everything from essential engine components to high-grade lubricants that keep your engine running smoothly.
                        </p>
                        <div className="flex items-center space-x-4">
                            <div className="text-center">
                                <span className="block text-3xl font-bold text-primary">100%</span>
                                <span className="text-sm text-gray-500">Genuine</span>
                            </div>
                            <div className="h-10 w-px bg-gray-300"></div>
                            <div className="text-center">
                                <span className="block text-3xl font-bold text-primary">24/7</span>
                                <span className="text-sm text-gray-500">Support</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="p-6 bg-gray-50 rounded-xl hover:shadow-lg transition-shadow duration-300 border border-gray-100">
                            <div className="mb-4">{feature.icon}</div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                            <p className="text-gray-600">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default About;
