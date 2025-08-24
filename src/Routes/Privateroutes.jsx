import React, { use } from 'react';
import { Authcontext } from '../Context/Authcontext';
import { Navigate, useLocation} from 'react-router';

const Privateroutes = ({children,allowedRoles}) => {
  const{user,loading, role }=use(Authcontext);
  const location = useLocation();
 
   

     if (loading || (user && !role)) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <span className="loading loading-spinner loading-xl"></span>
      </div>
    );
  }

  
    if (!user || !allowedRoles.includes(role)) {
    return <Navigate state={{from:location.pathname}} to="/login" />;
  }

    return children;
        
    
};


export default Privateroutes;