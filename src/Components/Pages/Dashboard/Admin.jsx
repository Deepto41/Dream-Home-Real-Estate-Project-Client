import React, { use } from 'react';
import { Authcontext } from '../../../Context/Authcontext';
import { FaUser, FaEnvelope, FaUserShield } from "react-icons/fa";

const Admin = () => {
  const { user, role } = use(Authcontext);

  return (
    <div className="max-w-xl mx-auto bg-gray-100 p-6 rounded-lg shadow-lg text-center">
      <h2 className="text-3xl font-bold mb-6 text-[#00B3F3]">My Profile</h2>
      
      {/* Profile Picture */}
      <div className="flex justify-center">
        <img 
          src={user?.photoURL} 
          alt="Profile" 
          className="w-24 h-24 rounded-sm border-4 border-[#00B3F3]  mb-4"
        />
      </div>

      {/* Name */}
      <p className="flex items-center justify-center text-gray-700 text-lg mb-2">
        <FaUser className="mr-2 text-[#00B3F3]" />
        <strong className="text-black mr-1">Name:</strong> {user?.displayName}
      </p>

      {/* Email */}
      <p className="flex items-center justify-center text-gray-700 text-lg mb-2">
        <FaEnvelope className="mr-2 text-[#00B3F3]" />
        <strong className="text-black mr-1">Email:</strong> {user?.email}
      </p>

      {/* Role */}
      <p className="flex items-center justify-center text-gray-700 text-lg">
        <FaUserShield className="mr-2 text-[#00B3F3]" />
        <strong className="text-black mr-1">Role:</strong> {role !== "admin" ? role : "Admin"}
      </p>
    </div>
  );
};

export default Admin;
