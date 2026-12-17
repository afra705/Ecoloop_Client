import React from 'react';
import Navbar from './home/Navbar';
import Banner from './home/Banner';
import WasteCategoriesSection from './home/WasteCategoriesSection';

const HomePage = () => {
  return (
    <div>
      <Navbar/>
      <Banner/>
      <WasteCategoriesSection/>
    </div>
  );
};

export default HomePage;