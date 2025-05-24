import { Outlet } from "react-router";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CustomerReview from "../components/CustomerReview";

const HomeLayout = () => {
  return (
    <div >
      <Navbar />
      <Outlet />
      <Footer/>
    </div>
  );
};
export default HomeLayout;
