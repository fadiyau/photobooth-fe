import React from 'react';
import TopTrendsSection from '../components/TopTrendsSection';
import FramesSection from '../components/FramesSection';
import Footer from '../components/Footer';

function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-between">
      <div>
        <TopTrendsSection />
      </div>

      <Footer />
    </div>
  );
}

export default HomePage;