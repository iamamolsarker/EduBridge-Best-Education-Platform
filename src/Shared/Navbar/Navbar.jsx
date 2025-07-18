import React, { useEffect, useState } from "react";
import Logo from "../Logo/Logo";
import { Link, NavLink, useNavigate } from "react-router";
import useAuth from "../../hooks/useAuth";
import Swal from "sweetalert2";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { user, logOut } = useAuth() || {}; 
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogOut = () => {
    logOut()
      .then(() => {
        Swal.fire("Success", "Note created successfully!", "success");
        navigate('/login')

      })
      .catch((error) => {
        console.log(error);
      });
  };

  const links = (
    <>
      <li>
        <NavLink to="/">Home</NavLink>
      </li>
      <li>
        <NavLink to="/study-sessions">Sessions</NavLink>
      </li>
      <li>
        <NavLink to="/all-tutor">All Tutor</NavLink>
      </li>
      <li>
        <NavLink to="/be-a-tutor">Become A Tutor</NavLink>
      </li>
    </>
  );

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300
  ${
    isScrolled
      ? "bg-white/30 backdrop-blur-md border-b border-white/20"
      : "bg-transparent"
  }
`}
    >
      <div className="navbar max-w-7xl mx-auto p-3">
        <div className="navbar-start">
          <Logo />
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-2 space-x-3 ">{links}</ul>
        </div>
        <div className="navbar-end">
          {user ? (
            <div className="dropdown dropdown-end">
              <label tabIndex={0} className="">
                {user?.photoURL ? (
                  <div className="w-10 rounded-full" title={user.displayName}>
                    <img
                      src={user?.photoURL}
                      alt={user.displayName || "User"}
                      
                      className="w-10 h-10 object-cover rounded-full border border-white"
                    />
                  </div>
                ) : (
                  <div title={user.displayName} className="w-10 h-10 rounded-full bg-violet-500 text-white flex items-center justify-center text-sm font-semibold uppercase">
                    {user.displayName?.charAt(0) ||
                      user.email?.charAt(0) ||
                      "U"}
                  </div>
                )}
              </label>
              <ul
                tabIndex={0}
                className="mt-3 z-[1] p-2 shadow menu menu-sm dropdown-content bg-base-100 rounded-box w-52 text-base"
              >
                <li>
                  <Link to="/dashboard">Dashboard</Link>
                </li>
                <li>
                  <button onClick={handleLogOut}>Logout</button>
                </li>
              </ul>
            </div>
          ) : (
            <Link
              className="bg-linear-to-bl from-violet-500 to-fuchsia-500 text-white px-6 py-2.5 rounded-xl"
              to="/login"
            >
              Login
            </Link>
          )}

          <div className="dropdown dropdown-bottom dropdown-end">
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
              {links}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
