import { use } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import { AuthContext } from "../provider/AuthProvider";

const Navbar = () => {
  const { user, logOut } = use(AuthContext);
  const navigate = useNavigate();

  const handleLogOut = () => {
    logOut().then(() => navigate("/"));
  };

  return (
    <div className="bg-base-100 shadow-sm">
      <div className="navbar  w-11/12 mx-auto">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <NavLink to={"/"}>Home</NavLink>
              </li>
              <li>
                <NavLink to={"/pay-bill"}>Pay Bill</NavLink>
              </li>
              <li>
                {
                  user && <NavLink to={"/my-profile"}>Profile</NavLink>
                }
              </li>
            </ul>
          </div>
          <Link to='/' className="btn btn-ghost text-xl"><img className="w-10" src="/card-payment-28.svg" alt="" />UtilityPay </Link>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <li>
              <NavLink to={"/"}>Home</NavLink>
            </li>
            <li>
              <NavLink to={"/pay-bill"}>Pay Bill</NavLink>
            </li>
            <li>
              {
                user && <NavLink to={"/my-profile"}>Profile</NavLink>
              }
            </li>
          </ul>
        </div>
        <div className="navbar-end">
          {user ? (
            <div>
              <div className="dropdown dropdown-end mr-6">
                <div
                  tabIndex={0}
                  role="button"
                  className="btn btn-ghost btn-circle avatar"
                >
                  <div className="w-10 rounded-full" title={user?.displayName}>
                    {
                      user.photoURL ? (
                        <img
                          alt="Tailwind CSS Navbar component"
                          src={user?.photoURL}
                        />
                      ) : (
                        <img
                          alt="Tailwind CSS Navbar component"
                          src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
                      )
                    }
                  </div>
                </div>
                <ul
                  tabIndex={0}
                  className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
                >
                  <li>
                    <a className="justify-between">{user?.displayName}</a>
                    <Link to="/my-profile"> Profile </Link>
                  </li>
                </ul>
              </div>
              <button onClick={handleLogOut} className="btn">
                Logout
              </button>
            </div>
          ) : (
            <div className="flex gap-3 md:flex-row">
              <NavLink to={"/login"} className="btn py-3 px-5">
                Login
              </NavLink>
              <NavLink to={"/register"} className="btn p-3 hidden md:inline-block ">
                Register
              </NavLink>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default Navbar;
