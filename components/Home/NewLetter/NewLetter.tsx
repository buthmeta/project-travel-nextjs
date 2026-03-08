import React from "react";
import { BsEnvelopePaper } from "react-icons/bs";

const NewLetter = () => {
  return (
    <div className="bg-black pb-16 pt-16 flex items-center justify-center w-full flex-col">
      <BsEnvelopePaper className="w-16 h-16 text-white mt-20" />
      <h1 className="text-lg sm:text-xl md:text-2xl text-white font-semibold mt-10 tracking-widest">
        Your Travel Journey Starts Here
      </h1>

      <p className="mt-3 text-white text-sm sm:text-sm">
        Sign up and we&apos;ll send the best deals to you
      </p>

      {/* subscription input and botton */}
      <div className="w-full">
        <input
          type="text"
          className="px-6 py-3.5 bg-white mt-8 w-[95%] sm:w-[80%] md:w-[60%] lg:w-[40%] block mx-auto rounded-lg outline-none"
          placeholder="Email"
        />

        <button className="px-6 py-3.5 bg-blue-900 text-white cursor-pointer transition-all duration-200 hover:bg-blue-950 mt-3 w-[95%] sm:w-[80%] md:w-[60%] lg:w-[40%] block mx-auto rounded-lg outline-none">
          Subscribe
        </button>
      </div>
    </div>
  );
};

export default NewLetter;
