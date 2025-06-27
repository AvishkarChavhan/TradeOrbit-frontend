import React from 'react';
import Footer from '../Footer';
import Navbar from '../Navbar';
import Hero from "./Hero";
import LeftSection from "./LeftSection";
import RightSection from "./RightSection";
import Universe from "./Universe";

function ProductPage() {
  return (
    <>
      <Hero/>
      <LeftSection 
        className="mb-4 mt-5 px-4 sm:px-0" 
        imageUrl="media/images/kite.png" 
        productName="Kite" 
        productDes="Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices." 
        link1="Try Demo" 
        link2="Learn More"
      />
      <RightSection 
        className="mb-4 px-4 sm:px-0" 
        imageUrl="media/images/console.png" 
        productName="Console" 
        productDes="The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations." 
        link1="leran More"
      />
      <LeftSection 
        className="mb-4 px-4 sm:px-0" 
        imageUrl="media/images/coin.png" 
        productName="Coin" 
        productDes="Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices." 
        link1="coin" 
        link2=""
      />
      <RightSection 
        className="mb-4 px-4 sm:px-0" 
        imageUrl="media/images/kite2.svg" 
        productName="Kite Connect API" 
        productDes="Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase." 
        link1="Kite connect"
      />
      <LeftSection 
        className="mb-4 px-4 sm:px-0" 
        imageUrl="media/images/varsity.png" 
        productName="varcity Mobile" 
        productDes="An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go." 
        link1="" 
        link2=""
      />
      <Universe/>
    </>
  );
}

export default ProductPage;