import { createBrowserRouter } from "react-router";
import HomeLayout from "../layouts/HomeLayout";
import Contact from "../pages/Contact";
import DetailsPage from "../pages/DetailsPage";
import Home from "../pages/Home";
import Login from "../pages/Login";
import MyProfile from "../pages/MyProfile";
import Register from "../pages/Register";
import PrivateRoute from "./PrivateRoute";
import ForgetPass from "../pages/ForgetPass";
import NotFoundCard from "../components/NotFoundCard";
import BillDetails from "../pages/BillDetails.jsx";
import AboutUs from "../pages/AboutUs.jsx";
import ContactUs from "../pages/ContactUs.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout />,
    children: [
      {
        path: "/",
        index: true,
        element: <Home />,
        loader: () => fetch("/items.json").then((res) => res.json()),
      },
      {
        path: "/details/:id",
        element: (
          <PrivateRoute>
            <DetailsPage />
          </PrivateRoute>
        ),
        loader: () => fetch("/items.json").then((res) => res.json()),
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/register",
        element: <Register></Register>,
      },
      {
        path: "/pay-bill",
        element: (
          <PrivateRoute>
            <Contact />
          </PrivateRoute>
        ),
        loader: () => fetch("/billdetails.json").then((res) => res.json()),
      },
      {
        path: "/pay-now/:id",
        element: (
          <PrivateRoute>
            <BillDetails key="Pay-Now" />
          </PrivateRoute>
        ),
        loader: () => fetch("/billdetails.json").then((res) => res.json()),
      },
      {
        path: "/my-profile",
        element: (
          <PrivateRoute>
            <MyProfile />
          </PrivateRoute>
        ),
      },
      {
        path: "/reset-email",
        element: <ForgetPass></ForgetPass>,
      },
      {
        path: "*",
        element: <NotFoundCard />
      },
      {
        path:"/about",
        Component: AboutUs
      },
      {
        path:"/contact-us",
        Component: ContactUs
      },
    ],
  },
]);

export default router;
