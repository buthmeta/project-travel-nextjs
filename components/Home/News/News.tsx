import SectionHeading from "@/components/Helper/SectionHeading";
import React from "react";
import NewsCard from "./NewsCard";

const News = () => {
  return (
    <div className="pt-16 pb-16">
      <SectionHeading heading="Travel News For You" />
      <div className="w-[80%] mt-15 mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
        <div>
          <NewsCard
            image="/images/n1.jpg"
            title="Top 10 place to visit in australia"
            date="15 November 2024"
          />
        </div>

        <div>
          <NewsCard
            image="/images/n2.jpg"
            title="Top 10 place to visit in chinese"
            date="18 November 2024"
          />
        </div>

        <div>
          <NewsCard
            image="/images/n3.jpg"
            title="Top 10 place to visit in singapore"
            date="20 December 2024"
          />
        </div>

        <div>
          <NewsCard
            image="/images/n4.jpg"
            title="Top 10 place to visit in pakistan"
            date="20 December 2024"
          />
        </div>
      </div>
    </div>
  );
};

export default News;
