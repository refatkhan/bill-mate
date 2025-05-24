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
import Bills from "../pages/Bills.jsx";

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
        path: "/my-profile",
        element: (
          <PrivateRoute>
            <MyProfile key="profile" />
          </PrivateRoute>
        ),
      },
      {
        path: "/reset-email",
        element: <ForgetPass></ForgetPass>,
      },
      {
        path:"/bills",
        element:<Bills/>
      },
      {
        path: "*",
        element: <NotFoundCard />
      }
    ],
  },
]);

export default router;
