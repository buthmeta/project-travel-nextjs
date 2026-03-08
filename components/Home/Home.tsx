"use client";
import React, { useEffect } from "react";
import Hero from "./Hero/Hero";
import Destination from "./Destinations/Destination";
import Hotel from "./Hotel/Hotel";
import WhyChoose from "./WhyChoose/WhyChoose";
import Review from "./Review/Review";
import News from "./News/News";
import NewLetter from "./NewLetter/NewLetter";
// import AOS from "aos";
// import "aos/dist/aos.css"; // You can also use <link> for styles

const Home = () => {
  // useEffect(() => {
  //   const initAOS = async () => {
  //     await import("aos");
  //     AOS.init({
  //       duration: 1000,
  //       easing: "ease",
  //       once: true,
  //       anchorPlacement: "top-bottom",
  //     });
  //   };

  //   initAOS();
  // }, []);

  return (
    <div className="overflow-hidde">
      <Hero />
      <Destination />
      <Hotel />
      <WhyChoose />
      <Review />
      <News />
      <NewLetter />
    </div>
  );
};

export default Home;
