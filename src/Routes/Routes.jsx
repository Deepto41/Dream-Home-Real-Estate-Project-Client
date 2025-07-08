import { createBrowserRouter } from "react-router";
import RootLayout from "../Layouts/RootLayout/RootLayout";
import Errorelement from "../Components/Errorelement/Errorelement";
import Home from "../Components/Home/Home";
import '../index.css'
import Allproperties from "../Components/Allproperties/Allproperties";
import Dashboard from "../Components/Dashboard/Dashboard";
import Login from "../Components/Login/Login";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    errorElement:<Errorelement></Errorelement>,
    children:[
    {
        index:true,
        Component: Home,
    },
    {
      path:'allproperties',
      Component: Allproperties,
    },
    {
      path:'dashboard',
      Component: Dashboard,
    },
    {
      path:'login',
      Component:Login,
    }
    ]
  },
]);
