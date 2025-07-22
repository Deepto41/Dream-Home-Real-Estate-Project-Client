import { createBrowserRouter } from "react-router";
import RootLayout from "../Layouts/RootLayout/RootLayout";
import Errorelement from "../Components/Errorelement/Errorelement";
import Home from "../Components/Home/Home";
import "../index.css";
import Regester from "../Components/Regester/Regester";
import Privateroutes from "./Privateroutes";
import User from "../Components/Pages/Dashboard/User";
import Agent from "../Components/Pages/Dashboard/Agent";
import Admin from "../Components/Pages/Dashboard/Admin";
import Dashboardlayout from "../Layouts/Dashboard/Dashboardlayout";
import Login from "../Components/Login/Login";
import Wishlist from "../Components/Pages/Dashboard/wishlist";
import Boughtproperties from "../Components/Pages/Dashboard/Boughtproperties";
import Review from "../Components/Pages/Dashboard/Review";
import Addproperty from "../Components/Pages/Dashboard/Addproperty";
import Myproperties from "../Components/Pages/Dashboard/Myaddedproperties";
import Soldproperties from "../Components/Pages/Dashboard/Soldproperties";
import Offers from "../Components/Pages/Dashboard/Offers";
import Manageproperties from "../Components/Pages/Dashboard/Manageproperties";
import Manageuser from "../Components/Pages/Dashboard/Manageuser";
import Managereview from "../Components/Pages/Dashboard/Managereview";
import Myaddedproperties from "../Components/Pages/Dashboard/Myaddedproperties";
import Propertydetails from "../Components/Pages/Propertydetails/Propertydetails";
import Allproperties from "../Components/Allproperties/Allproperties";
import Makeoffer from "../Components/Pages/Dashboard/Makeoffer";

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
        element: (
          <Privateroutes allowedRoles={["user", "agent", "admin"]}>
            <Allproperties></Allproperties>
          </Privateroutes>
        ),
      },

      {
        path: "login",
        Component: Login,
      },
      {
        path: "regester",
        Component: Regester,
      },
      {
        path: "/property/:_id",
        element: (
          <Privateroutes allowedRoles={["user", "agent", "admin"]}>
            <Propertydetails />
          </Privateroutes>
        ),
      },
      {
        path: "/makeoffer/:_id",
        element: (
          <Privateroutes allowedRoles={["user"]}>
            <Makeoffer></Makeoffer>
          </Privateroutes>
        ),
      },
    ],
  },
  {
    path: "/dashboard",
    element: (
      <Privateroutes allowedRoles={["user", "agent", "admin"]}>
        <Dashboardlayout></Dashboardlayout>
      </Privateroutes>
    ),
    children: [
      {
        path: "profile",
        element: (
          <Privateroutes allowedRoles={["user"]}>
            <User></User>
          </Privateroutes>
        ),
      },
      {
        path: "wishlist",
        element: (
          <Privateroutes allowedRoles={["user"]}>
            <Wishlist></Wishlist>
          </Privateroutes>
        ),
      },

      {
        path: "bought",
        element: (
          <Privateroutes allowedRoles={["user"]}>
            <Boughtproperties></Boughtproperties>
          </Privateroutes>
        ),
      },
      {
        path: "reviews",
        element: (
          <Privateroutes allowedRoles={["user"]}>
            <Review></Review>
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
        path: "add-property",
        element: (
          <Privateroutes allowedRoles={["agent"]}>
            <Addproperty></Addproperty>
          </Privateroutes>
        ),
      },
      {
        path: "my-properties",
        element: (
          <Privateroutes allowedRoles={["agent"]}>
            <Myproperties></Myproperties>
          </Privateroutes>
        ),
      },
      {
        path: "sold-properties",
        element: (
          <Privateroutes allowedRoles={["agent"]}>
            <Soldproperties></Soldproperties>
          </Privateroutes>
        ),
      },
      {
        path: "offers",
        element: (
          <Privateroutes allowedRoles={["agent"]}>
            <Offers></Offers>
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
      {
        path: "manage-properties",
        element: (
          <Privateroutes allowedRoles={["admin"]}>
            <Manageproperties></Manageproperties>
          </Privateroutes>
        ),
      },
      {
        path: "manage-users",
        element: (
          <Privateroutes allowedRoles={["admin"]}>
            <Manageuser></Manageuser>
          </Privateroutes>
        ),
      },
      {
        path: "manage-reviews",
        element: (
          <Privateroutes allowedRoles={["admin"]}>
            <Managereview></Managereview>
          </Privateroutes>
        ),
      },
    ],
  },
]);
