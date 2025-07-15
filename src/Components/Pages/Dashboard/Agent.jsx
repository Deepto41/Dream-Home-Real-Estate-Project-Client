import React, { use } from 'react';
import { Authcontext } from '../../../Context/Authcontext';

const Agent = () => {
     const { user, role } = use(Authcontext);

  return (
   <div className="max-w-xl mx-auto bg-gray-200 p-6 rounded shadow text-center items-center">
      <h2 className="text-2xl font-bold mb-4">My Profile</h2>
       <div className='flex justify-center'>
         <img  src={user?.photoURL} alt="Profile" className="w-24 h-24 rounded-full mb-4 " />
       </div>
      <p><strong>Name:</strong> {user?.displayName}</p>
      <p><strong>Email:</strong> {user?.email}</p>
      <p><strong>Role:</strong> {role !== "admin" ? role : "admin"}</p>
    </div>
  );
};

export default Agent;