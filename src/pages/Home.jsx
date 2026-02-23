import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Products from '../components/Products';
import WhyChooseUs from '../components/WhyChooseUs';
import CTAStrip from '../components/CTAStrip';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';
import SEO from '../components/SEO';

const Home = () => {
    return (
        <>
            <SEO
                title="SLS Motors - Genuine Car Spare Parts & Lubricants in Hyderabad"
                description="Best car spare parts shop in Hyderabad. We supply genuine automobile parts, oils, and lubricants in LBNagar, Uppal, Nagole, and Ibrahimpatnam."
                keywords="SLS Motors, car spare parts, automobile parts, car oils, lubricants, Hyderabad, LBNagar, Uppal, Nagole, Ibrahimpatnam, genuine spare parts"
                canonical="https://slsmotors.in"
            />
            <Hero />
            <About />
            <Products />
            <WhyChooseUs />
            <CTAStrip />
            <Testimonials />
            <Contact />
        </>
    );
};

export default Home;
