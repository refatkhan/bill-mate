import { Link } from "react-router";
import { AuthContext } from "../provider/AuthProvider";
import { use } from "react";

const Banner = () => {
  const {user} = use(AuthContext)
  return (
    <div
      className="hero min-h-screen relative "
      style={{
        backgroundImage: `url("/hero.png")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="hero-overlay bg-opacity-60"></div>
      <div className="hero-content text-neutral-content text-center">
        <div className="max-w-2xl space-y-8">
          <h1 className="text-6xl font-bold tracking-tight animate-fade-in">
           Stay Paid Up
          </h1>
          <p className="text-lg leading-relaxed">
            Take control of your finances with ease. Our intuitive platform lets you securely manage bills, update profiles, and stay on top of due dates.
          </p>
          <div className="flex gap-4 justify-center">
            <Link to={user? "/pay-bill": "/login"} className="btn btn-lg btn-secondary text-white hover:bg-white hover:text-secondary hover:border-0 shadow-md transition duration-300">
              Get Started
            </Link >
            {/* <button className="btn btn-outline btn-lg text-white border-white hover:bg-white hover:text-black transition-all">
              Learn More
            </button> */}
          </div>
        </div>
      </div>
    </div>
  );
};
export default Banner;
