import React from 'react';
import Navbar from './home/Navbar';
import Banner from './home/Banner';
import WasteCategoriesSection from './home/WasteCategoriesSection';
import WhyChooseUsSection from './home/WhyChooseUsSection';

const HomePage = () => {
  return (
    <div>
      <Navbar/>
      <Banner/>
      <WasteCategoriesSection/>
      <WhyChooseUsSection/>
    </div>
  );
};

export default HomePage;