import React, { use } from 'react';
import { Authcontext } from '../../../Context/Authcontext';

const Agent = () => {
     const { user, role } = use(Authcontext);

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold mb-4">My Profile</h2>
      <img src={user?.photoURL} alt="Profile" className="w-24 h-24 rounded-full mb-4" />
      <p><strong>Name:</strong> {user?.displayName}</p>
      <p><strong>Email:</strong> {user?.email}</p>
      <p><strong>Role:</strong> {role !== "agent" ? role : "agent"}</p>
    </div>
  );
};

export default Agent;