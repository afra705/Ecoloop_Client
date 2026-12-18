import React from 'react';
import Navbar from './home/Navbar';
import Banner from './home/Banner';
import WasteCategoriesSection from './home/WasteCategoriesSection';
import WhyChooseUsSection from './home/WhyChooseUsSection';
import CollectionProcessSection from './home/CollectionProcessSection';
import RecyclingAwarenessSection from './home/RecyclingAwarenessSection';
import FeeEstimatorSection from './home/FeeEstimatorSection';
import InteractiveGuideSection from './home/InteractiveGuideSection';
import Footer from './home/Footer';

const HomePage = () => {
  return (
    <div>
      <Navbar/>
      <Banner/>
      <WasteCategoriesSection/>
      <WhyChooseUsSection/>
      <CollectionProcessSection/>
      <RecyclingAwarenessSection/>
      <FeeEstimatorSection/>
      <InteractiveGuideSection/>
      <Footer/>
    </div>
  );
};

export default HomePage;