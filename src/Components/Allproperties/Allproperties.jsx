import React, { use, useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { Authcontext } from "../../Context/Authcontext";
import { MdLocationOn } from "react-icons/md";
import { AiOutlineDollarCircle } from "react-icons/ai";
import { BsPersonFill } from "react-icons/bs";
import { FaCheckCircle, FaTimesCircle, FaHome } from "react-icons/fa";
import { FaSearch } from "react-icons/fa";

const Allproperties = () => {
  const [properties, setProperties] = useState([]);
  const { loading, setLoading } = use(Authcontext);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const response = await fetch("http://localhost:3000/properties/verified");
        if (!response.ok) {
          throw new Error(`Failed to fetch properties: ${response.status}`);
        }
        const data = await response.json();
        setProperties(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProperties();
  }, []);

  const extractLowestPrice = (priceRange) => {
    const match = priceRange?.match(/\d+/);
    return match ? parseInt(match[0], 10) : 0;
  };

  const filteredAndSortedProperties = properties
    .filter((property) =>
      property.location?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      const priceA = extractLowestPrice(a.priceRange);
      const priceB = extractLowestPrice(b.priceRange);
      return sortOrder === "asc" ? priceA - priceB : priceB - priceA;
    });

  if (loading) return <p>Loading properties...</p>;
  if (error) return <p className="text-red-600">Error: {error}</p>;
  if (properties.length === 0) return <span className=" mx-auto text-center text-4xl font-bold loading loading-bars loading-xl"></span>;

  return (
    <div className=" mx-auto p-4">
      <h2 className="text-3xl font-bold mb-6 text-center text-gradient-to-r from-[#00B3F3] to-[#F9B233]">
       <span className="text-[#00B3F3]">All</span> <span className="text-[#F9B233]">Properties</span>
      </h2>

      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
         
        <input
          type="text"
          placeholder="Search by location..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full sm:w-1/2 p-2 border border-gray-300 rounded shadow-sm "
        />
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="p-2 border border-gray-300  rounded shadow-sm"
        >
          <option value="asc">Sort by Price: Low to High</option>
          <option value="desc">Sort by Price: High to Low</option>
        </select>
      </div>

      {filteredAndSortedProperties.length === 0 ? (
        <p className="text-center text-gray-600">No matching properties found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredAndSortedProperties.map((property) => (
            <div
              key={property._id}
              className=" rounded-lg shadow-md overflow-hidden flex flex-col hover:shadow-xl transition"
            >
              <img
                src={property.image}
                alt={property.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4 flex flex-col flex-grow space-y-2">
                {/* Property Name */}
                <h3 className="text-xl font-bold text-[#00B3F3] flex items-center gap-2">
                  <FaHome /> {property.title}
                </h3>

                {/* Location */}
                <p className="flex items-center gap-2 text-[#F9B233]">
                  <MdLocationOn /> {property.location}
                </p>

                {/* Agent */}
                <p className="text-purple-600 font-medium flex items-center gap-2">
                  <BsPersonFill /> {property.agentName}
                </p>

                {/* Status */}
                <p className="flex items-center gap-2 text-sm">
                
                  {property.status === "verified" ? (
                    <span className="text-green-600 flex items-center gap-1">
                      <FaCheckCircle /> Verified
                    </span>
                  ) : (
                    <span className="text-red-600 flex items-center gap-1">
                      <FaTimesCircle /> Not Verified
                    </span>
                  )}
                </p>

                {/* Price */}
                <p className="flex items-center gap-2 text-black font-semibold">
                  <AiOutlineDollarCircle /> {property.priceRange}
                </p>

                {/* Details Button */}
                <button
                  onClick={() => navigate(`/property/${property._id}`)}
                  className="mt-auto bg-blue-600 hover:bg-[#F9B233] text-white py-2 px-4 rounded flex items-center justify-center gap-2 cursor-pointer"
                >
                  View Details 
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Allproperties;
