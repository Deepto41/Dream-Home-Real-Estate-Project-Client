import React, { use } from 'react';
import { Authcontext } from '../../Context/Authcontext';
import { Link, Outlet, useLocation } from 'react-router';
import { 
  FaTachometerAlt, FaUser, FaHeart, FaShoppingCart, 
  FaStar, FaHome, FaPlus, FaListAlt, FaCheckCircle, 
  FaUsers, FaComments 
} from 'react-icons/fa';
import Navbar from '../../Components/Navbar/Navbar';
import Logo from '../../Components/Logo/Logo';

const Dashboardlayout = () => {
  const { role } = use(Authcontext);
  const location = useLocation();

  const linkClasses = (path) =>
    `flex items-center gap-2 px-3 py-2 rounded-lg transition-colors duration-300 ${
      location.pathname === path 
        ? 'bg-white text-[#00B3F3] font-semibold shadow-md' 
        : 'text-white hover:bg-white hover:text-[#00B3F3]'
    }`;

  return (
    <div>
      <Logo></Logo>
    <div className="flex min-h-screen bg-gray-100 text-black">
    
      {/* Sidebar */}
      <aside className="w-64 bg-[#00B3F3] p-4">
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-white">
          <FaTachometerAlt /> Dashboard
        </h2>
        <ul className="space-y-2">
          {role === "user" && (
            <>
              <li><Link to="/dashboard/profile" className={linkClasses("/dashboard/profile")}><FaUser /> My Profile</Link></li>
              <li><Link to="/dashboard/wishlist" className={linkClasses("/dashboard/wishlist")}><FaHeart /> Wishlist</Link></li>
              <li><Link to="/dashboard/bought" className={linkClasses("/dashboard/bought")}><FaShoppingCart /> Property Bought</Link></li>
              <li><Link to="/dashboard/reviews" className={linkClasses("/dashboard/reviews")}><FaStar /> My Reviews</Link></li>
            </>
          )}

          {role === "agent" && (
            <>
              <li><Link to="/dashboard/agent" className={linkClasses("/dashboard/agent")}><FaUser /> Agent Profile</Link></li>
              <li><Link to="/dashboard/add-property" className={linkClasses("/dashboard/add-property")}><FaPlus /> Add Property</Link></li>
              <li><Link to="/dashboard/my-properties" className={linkClasses("/dashboard/my-properties")}><FaListAlt /> My Added Properties</Link></li>
              <li><Link to="/dashboard/sold-properties" className={linkClasses("/dashboard/sold-properties")}><FaCheckCircle /> Sold Properties</Link></li>
              <li><Link to="/dashboard/offers" className={linkClasses("/dashboard/offers")}><FaShoppingCart /> Requested Properties</Link></li>
            </>
          )}

          {role === "admin" && (
            <>
              <li><Link to="/dashboard/admin" className={linkClasses("/dashboard/admin")}><FaUser /> Admin Profile</Link></li>
              <li><Link to="/dashboard/manage-properties" className={linkClasses("/dashboard/manage-properties")}><FaHome /> Manage Properties</Link></li>
              <li><Link to="/dashboard/manage-users" className={linkClasses("/dashboard/manage-users")}><FaUsers /> Manage Users</Link></li>
              <li><Link to="/dashboard/manage-reviews" className={linkClasses("/dashboard/manage-reviews")}><FaComments /> Manage Reviews</Link></li>
            </>
          )}
        </ul>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 bg-white">
        {/* <h2 className="font-bold text-2xl text-center text-[#00B3F3] mb-4">Dashboard</h2> */}
        <Outlet />
        <Link to="/">
          <button className="btn bg-[#00B3F3] hover:bg-[#0099cc] text-white w-full mt-5 mb-6">Back To Home</button>
        </Link>
      </main>
    </div>
    </div>
  );
};

export default Dashboardlayout;
