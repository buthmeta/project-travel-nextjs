"use client";
import React, { useState } from "react";
import Navbar from "./Navbar";
import MobileNavbar from "./MobileNavbar";

const Responsive = () => {
  const [showNavbar, setNavbar] = useState(false);
  const handNavShow = () => setNavbar(true);
  const handleClose = () => setNavbar(false);
  return (
    <div>
      <Navbar openNav={handNavShow} />
      <MobileNavbar showNav={showNavbar} closeNav={handleClose} />
    </div>
  );
};

export default Responsive;
