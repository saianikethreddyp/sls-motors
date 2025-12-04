import React from 'react';
import Layout from './components/Layout';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import Contact from './components/Contact';
import SEO from './components/SEO';

function App() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "AutoPartsStore",
    "name": "SLS Motors",
    "image": "https://slsmotors.in/logo.png",
    "description": "Genuine automobile spare parts, car oils, and lubricants in Hyderabad. Serving LBNagar, Uppal, Nagole, and Ibrahimpatnam.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "LBNagar",
      "addressLocality": "Hyderabad",
      "addressRegion": "Telangana",
      "postalCode": "500074",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 17.3544,
      "longitude": 78.5532
    },
    "url": "https://slsmotors.in",
    "telephone": "+919876543210",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday"
        ],
        "opens": "09:00",
        "closes": "21:00"
      }
    ]
  };

  return (
    <Layout>
      <SEO
        title="SLS Motors - Genuine Car Spare Parts & Lubricants in Hyderabad"
        description="Best car spare parts shop in Hyderabad. We supply genuine automobile parts, oils, and lubricants in LBNagar, Uppal, Nagole, and Ibrahimpatnam."
        keywords="SLS Motors, car spare parts, automobile parts, car oils, lubricants, Hyderabad, LBNagar, Uppal, Nagole, Ibrahimpatnam, genuine spare parts"
        canonical="https://slsmotors.in"
      />
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
      <Hero />
      <About />
      <Products />
      <Contact />
    </Layout>
  );
}

export default App;
