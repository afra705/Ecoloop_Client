import React from 'react';
import Navbar from './home/Navbar';
import Banner from './home/Banner';
import WasteCategoriesSection from './home/WasteCategoriesSection';
import WhyChooseUsSection from './home/WhyChooseUsSection';
import CollectionProcessSection from './home/CollectionProcessSection';
import RecyclingAwarenessSection from './home/RecyclingAwarenessSection';

const HomePage = () => {
  return (
    <div>
      <Navbar/>
      <Banner/>
      <WasteCategoriesSection/>
      <WhyChooseUsSection/>
      <CollectionProcessSection/>
      <RecyclingAwarenessSection/>
    </div>
  );
};

export default HomePage;