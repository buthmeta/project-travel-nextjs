import Link from "next/link";
import React from "react";
import { FaDribbble, FaFacebook, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="pt-16 pb-16">
      <div className="w-[80%] mx-auto items-start grid-cols-1 sm:grid-cols-2 grid md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* 1st part */}
        <div className="space-y-5">
          <h1 className="text-lg font-bold">Company</h1>
          <p className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-800">
            About Us
          </p>

          <p className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-800">
            Careers
          </p>

          <p className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-800">
            Blogs
          </p>

          <p className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-800">
            Gift Cards
          </p>

          <p className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-800">
            Magazine
          </p>
        </div>

        {/* 2st part */}
        <div className="space-y-5">
          <h1 className="text-lg font-bold">Support</h1>
          <p className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-800">
            Contact
          </p>

          <p className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-800">
            Legal Notices
          </p>

          <p className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-800">
            Privacy Policy
          </p>

          <p className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-800">
            Term & Support
          </p>

          <p className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-800">
            Sitemap
          </p>
        </div>

        {/* 3st part */}
        <div className="space-y-5">
          <h1 className="text-lg font-bold">Other Services</h1>
          <p className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-800">
            Get our services
          </p>

          <p className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-800">
            Future
          </p>

          <p className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-800">
            Travel
          </p>

          <p className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-800">
            Gift Packets
          </p>

          <p className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-800">
            Best Travel
          </p>
        </div>

        {/* 4st part */}
        <div className="space-y-5">
          <h1 className="text-lg font-bold">Contact Us</h1>

          <div className="mt-6">
            <h1 className="text-sm text-gray-600">Our Mobile Number</h1>
            <h1 className="font-bold">+885 1075 382 908</h1>
          </div>

          <div className="mt-6">
            <h1 className="text-sm text-gray-600">Our Email</h1>
            <h1 className="font-bold">tripi@gmail.com</h1>
          </div>
        </div>
      </div>

      {/* button sections */}
      <div
        className="mt-8 w-[80%] mx-auto border-t pt-8 flex flex-col md:flex-row justify-between items-center text-gray-600
      text-sm "
      >
        <p className="text-center md:text-left">
          Copying 2026 Webdev. All Right Reserved
        </p>

        <div className="flex items-center space-x-4 mt-4 md:mt-0">
          <span>Special : </span>

          <Link href="#" className="text-gray-500 hover:text-gray-800">
            {" "}
            <FaFacebook />{" "}
          </Link>

          <Link href="#" className="text-gray-500 hover:text-gray-800">
            {" "}
            <FaTwitter />{" "}
          </Link>

          <Link href="#" className="text-gray-500 hover:text-gray-800">
            {" "}
            <FaDribbble />{" "}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Footer;
