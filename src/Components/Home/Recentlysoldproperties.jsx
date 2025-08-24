import React, { useEffect, useState } from "react";
import { MdLocationOn } from "react-icons/md";
import { AiOutlineDollarCircle } from "react-icons/ai";
import { BsPersonFill } from "react-icons/bs";
import { FaHome } from "react-icons/fa";

const Recentlysoldproperties = () => {
  const [soldProperties, setSoldProperties] = useState([]);

  useEffect(() => {
    const hardcodedData = [
      {
        title: "Cozy Family House",
        priceRange: "220,000 - 240,000",
        location: "Khulna",
        agentName: "Raju Ahmed",
        image: "https://i.ibb.co/RGW3M7hG/urban-traffic-with-cityscape.jpg",
      },
      {
        title: "Modern Downtown",
        priceRange: "310,000 - 330,000",
        location: "Rajshahi",
        agentName: "Hasibul Islam",
        image: "https://i.ibb.co/wh24dtQz/3d-electric-car-building.jpg",
      },
      {
        title: "Luxury Villa by the Lake",
        priceRange: "750,000 - 800,000",
        location: "Barisal",
        agentName: "Akash Adhikary",
        image: "https://i.ibb.co/gMGFHdyb/slider-4.jpg",
      },
    ];

    setSoldProperties(hardcodedData);
  }, []);

  return (
    <div className="py-10 ">
      <div className="max-w-6xl mx-auto px-4 pb-4 ">
        <h2 className="text-3xl font-bold mb-6 text-centertext-gradient-to-r from-[#00B3F3] to-[#F9B233] flex justify-center items-center gap-2">
         Recently<span className="text-[#00B3F3]">Sold</span> <span className="text-[#F9B233]">Properties</span>
        </h2>

        <div className="grid gap-6 md:grid-cols-3 sm:grid-cols-2 grid-cols-1">
          {soldProperties.map((prop, i) => (
            <div
              key={i}
              className="bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-xl transition"
            >
              <img
                src={prop.image || "/default-property.jpg"}
                alt={prop.title}
                className="w-full h-52 object-cover"
              />
              <div className="p-4 space-y-2">
                <h3 className="text-xl font-bold text-[#00B3F3] flex items-center gap-2">
                  <FaHome /> {prop.title}
                </h3>
                <p className="flex items-center gap-2 text-[#F9B233]">
                  <MdLocationOn /> {prop.location}
                </p>
                <p className="flex items-center gap-2 text-green-600">
                  <AiOutlineDollarCircle /> {prop.priceRange}
                </p>
                <p className="flex items-center gap-2 text-purple-600">
                  <BsPersonFill /> {prop.agentName}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Recentlysoldproperties;
