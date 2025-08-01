
import React, { use, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { Authcontext } from "../../Context/Authcontext";

const Allproperties = () => {
  const [properties, setProperties] = useState([]);
 const{loading,setLoading}=use(Authcontext)
  const [error, setError] = useState(null);
   const [searchTerm, setSearchTerm] = useState("");
     const [sortOrder, setSortOrder] = useState("asc"); 

  const navigate = useNavigate();

  useEffect(() => {
    const fetchProperties = async () => {

setLoading(true)
      try {
        const response = await fetch("https://dream-home-server-eight.vercel.app/properties/verified");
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

  if (properties.length === 0) return <p>No verified properties found.</p>;

   return (
    <div className="max-w-7xl mx-auto p-4">
      <h2 className="text-3xl font-bold mb-4 text-black text-center mt-4">All Properties</h2>

      
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
        <input
          type="text"
          placeholder="Search by location..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full sm:w-1/2 p-2 border border-gray-300 rounded shadow-sm text-black"
        />

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="p-2 border border-gray-300 text-black rounded shadow-sm"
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
              className="border rounded-lg shadow-md overflow-hidden flex flex-col"
            >
              <img
                src={property.image}
                alt={property.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4 flex flex-col flex-grow">
                <h3 className="text-lg font-semibold text-black">{property.title}</h3>
                <p className="text-gray-600">{property.location}</p>

                <div className="flex items-center mt-2">
                  <img
                    src={property.agentImage || "/default-agent.png"}
                    alt={property.agentName}
                    className="w-10 h-10 rounded-full object-cover mr-3"
                  />
                  <p className="text-sm font-medium text-black">
                    Agent Name: {property.agentName}
                  </p>
                </div>

                <p className="mt-2 text-sm text-black">
                  <strong>Status:</strong>{" "}
                  <span
                    className={
                      property.status === "verified"
                        ? "text-green-600"
                        : "text-red-600"
                    }
                  >
                    {property.status}
                  </span>
                </p>

                <p className="mt-1 text-sm font-semibold text-black">
                  Price: {property.priceRange}
                </p>

                <button
                  onClick={() => navigate(`/property/${property._id}`)}
                  className="mt-auto bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded"
                >
                  Details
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
