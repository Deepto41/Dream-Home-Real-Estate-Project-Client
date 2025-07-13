import { createBrowserRouter } from "react-router";
import RootLayout from "../Layouts/RootLayout/RootLayout";
import Errorelement from "../Components/Errorelement/Errorelement";
import Home from "../Components/Home/Home";
import "../index.css";
import Allproperties from "../Components/Allproperties/Allproperties";

import Regester from "../Components/Regester/Regester";
import Privateroutes from "./Privateroutes";
import User from "../Components/Pages/Dashboard/User";
import Agent from "../Components/Pages/Dashboard/Agent";
import Admin from "../Components/Pages/Dashboard/Admin";
import Dashboardlayout from "../Layouts/Dashboard/Dashboardlayout";
import Login from "../Components/Login/Login";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    errorElement: <Errorelement></Errorelement>,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "allproperties",
        Component: Allproperties,
      },
      
      {
       
      },
      {
        path: "login",
        Component: Login,
      },
      {
        path: "regester",
        Component: Regester,
      },
    ],
  },
  {
    path:'/dashboard',
    element:(
      <Privateroutes allowedRoles={["user", "agent", "admin"]}>
        <Dashboardlayout></Dashboardlayout>
      </Privateroutes>
    ),
    children:[
       {
        path: "user",
        element: (
          <Privateroutes allowedRoles={["user"]}>
           <User></User>
          </Privateroutes>
        ),
      },
        {
        path: "agent",
        element: (
          <Privateroutes allowedRoles={["agent"]}>
           <Agent></Agent>
          </Privateroutes>
        ),
      },
      {
        path: "admin",
        element: (
         <Privateroutes allowedRoles={["admin"]}>
         <Admin></Admin>
         </Privateroutes>
        ),
      },
    ]
  }
]);
