import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';

// Lazy load pages for better performance
const Home = lazy(() => import('./pages/Home'));
const ProductsPage = lazy(() => import('./pages/ProductsPage'));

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
    <Router>
      <Layout>
        {/* Valid structured data for SEO */}
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>

        <Suspense fallback={
          <div className="flex justify-center items-center min-h-screen bg-gray-50">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-primary"></div>
          </div>
        }>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<ProductsPage />} />
          </Routes>
        </Suspense>
      </Layout>
    </Router>
  );
}

export default App;
