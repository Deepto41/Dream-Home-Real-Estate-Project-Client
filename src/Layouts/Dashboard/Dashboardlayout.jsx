import React, { use } from 'react';
import { Authcontext } from '../../Context/Authcontext';
import { Link, Outlet } from 'react-router';

const Dashboardlayout = () => {
    const { role } = use(Authcontext);

  return (
    <div className="flex min-h-screen bg-red-500 text-black">
      {/* Sidebar */}
      <aside className="w-64 bg-[#00B3F3] p-4">
        <h2 className="text-xl font-bold mb-4">Dashboard</h2>
        <ul className="space-y-2">
          {role === "user" && (
            <>
              <li><Link to="/dashboard/profile">My Profile</Link></li>
              <li><Link to="/dashboard/wishlist">Wishlist</Link></li>
              <li><Link to="/dashboard/bought">Property Bought</Link></li>
              <li><Link to="/dashboard/reviews">My Reviews</Link></li>
            </>
          )}

          {role === "agent" && (
            <>
              <li><Link to="/dashboard/agent">Agent Profile</Link></li>
              <li><Link to="/dashboard/add-property">Add Property</Link></li>
              <li><Link to="/dashboard/my-properties">My added properties</Link></li>
              <li><Link to="/dashboard/sold-properties">Sold Properties</Link></li>
              <li><Link to="/dashboard/offers">Requested Properties</Link></li>
            </>
          )}

          {role === "admin" && (
            <>
              <li><Link to="/dashboard/admin">Admin Profile</Link></li>
              <li><Link to="/dashboard/manage-properties">Manage Properties</Link></li>
              <li><Link to="/dashboard/manage-users">Manage Users</Link></li>
              <li><Link to="/dashboard/manage-reviews">Manage Reviews</Link></li>
            </>
          )}
        </ul>
      </aside>

      <main className="flex-1 p-6 bg-base-100 w-11/12 mx-auto">
        <h2 className='font-bold text-2xl text-center text-black mb-4'>Dashboard</h2>
        <Outlet />
        <Link to='/'><button className='btn btn-primary text-center w-full mt-5 mb-6'>Back To Home</button></Link>
      </main>
    </div>
  );
};

export default Dashboardlayout;