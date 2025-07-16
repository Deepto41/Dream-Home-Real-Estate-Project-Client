import React, { useEffect, useState } from 'react';

const Recentlysoldproperties = () => {

const [soldProperties, setSoldProperties] = useState([]);

  useEffect(() => {
    
    const hardcodedData = [
      {
        title: "Cozy Family House",
        priceRange: "220,000 - 240,000",
        location: "kHULNA",
        agentName: "Raju Ahmed",
        image: "https://i.ibb.co/dJbYYscM/waist-up-portrait-handsome-serious-unshaven-male-keeps-hands-together-dressed-dark-blue-shirt-has-ta.jpg",
      },
      {
        title: "Modern Downtown ",
        priceRange: "310,000 - 330,000",
        location: "Rajshahi",
        agentName: "Hasibul Islam",
        image: "https://i.ibb.co/3yz6MV4z/young-bearded-man-with-striped-shirt.jpg",
      },
      {
        title: "Luxury Villa by the Lake",
        priceRange: "750,000 - 800,000",
        location: "Barisal",
        agentName: "Akash Adhikary",
        image: "https://i.ibb.co/h1cL0b33/agentl.jpg",
      },
    ];

    setSoldProperties(hardcodedData);
  }, []);


    return (
        <div>
        
            
              <div className="max-w-6xl mx-auto my-10 px-4">
      <h2 className="text-3xl font-bold text-center mb-6 text-black">🏠 Recently Sold Properties</h2>

      <div className="grid gap-6 md:grid-cols-3 sm:grid-cols-2 grid-cols-1">
        {soldProperties.map((prop, i) => (
          <div key={i} className="bg-white shadow-md rounded-lg overflow-hidden">
            <img
              src={prop.image || "/default-property.jpg"}
              alt={prop.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-bold text-black">{prop.title}</h3>
              <p className="text-gray-600">Location: {prop.location}</p>
              <p className="text-gray-600">Price: {prop.priceRange}</p>
              <p className="text-gray-600">Agent: {prop.agentName}</p>
            </div>
          </div>
        ))}
      </div>
    </div>

        </div>
    );
};

export default Recentlysoldproperties;