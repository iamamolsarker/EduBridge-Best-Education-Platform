import React from "react";
import { NavLink, Outlet } from "react-router";
import Logo from "../../Shared/Logo/Logo";
import useUserRole from "../../hooks/useUserRole";
import useAuth from "../../hooks/useAuth";
import Swal from "sweetalert2";
import Loading from "../../Component/Loading/Loading";

const DashboardLayout = () => {
  const { logOut } = useAuth();
  const { role, roleLoading } = useUserRole();

  const handleLogOut = () => {
    logOut()
      .then(() => {
        Swal.fire("Logged Out!", "Logged out successfully!", "success");
      })
      .catch((error) => {
        console.log(error);
      });
  };
  if (roleLoading) {
    return <Loading/>;
  }
  return (
    <div className="drawer lg:drawer-open">
      <input id="dashboard-drawer" type="checkbox" className="drawer-toggle" />
      <div className="drawer-content flex flex-col">
        {/* Navbar (Sticky top bar) */}
        <div className="w-full navbar bg-base-300 lg:hidden">
          <div className="flex-none">
            <label
              htmlFor="dashboard-drawer"
              className="btn btn-square btn-ghost"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                className="inline-block h-6 w-6 stroke-current"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </label>
          </div>
          <Logo />
        </div>

        {/* Main Page Content */}
        <div className="p-4">
          <Outlet></Outlet>
        </div>
      </div>

      {/* Sidebar */}
      <div className="drawer-side">
        <label
          htmlFor="dashboard-drawer"
          className="drawer-overlay lg:hidden"
        ></label>

        <ul className="menu p-4 w-80 min-h-full bg-base-200 text-base-content space-y-2 justify-between">
          <div>
            {/* Sidebar content */}
            <Logo />
            <li className="mt-6">
              <NavLink to="/dashboard" end>
                Dashboard (All user)
              </NavLink>
            </li>
            {role === "admin" && (
              <>
                <li>
                  <NavLink to="/dashboard/users">All Users(Admin)</NavLink>
                </li>
                <li>
                  <NavLink to="/dashboard/pending-tutors">
                    Pending Tutors (Admin)
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/dashboard/all-tutors">
                    All Tutors(Admin)
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/dashboard/pending-sessions">
                    Pending Sessions(Admin)
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/dashboard/all-sessions">
                    All Sessions(Admin)
                  </NavLink>
                </li>
              </>
            )}

            {/* Tutor Routes */}
            {role === "tutor" && (
              <>
                <li>
                  <NavLink to="/dashboard/add-new-session">
                    Add A Session
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/dashboard/my-rejected-sessions">
                    My Rejected Sessions (Tutor)
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/dashboard/my-sessions">
                    My Sessions (Tutor)
                  </NavLink>
                </li>
              </>
            )}

            {/* Student Routes */}
            {role === "student" && (
              <>
                <li>
                  <NavLink to="/study-sessions">All Sessions (Student)</NavLink>
                </li>
                <li>
                  <NavLink to="/dashboard/my-booked-sessions">
                    My Booked Sessions (Student)
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/dashboard/create-a-note">
                    Create Note (Student)
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/dashboard/my-notes">My Notes (Student)</NavLink>
                </li>
              </>
            )}
          </div>
          <>
            <button onClick={handleLogOut} className="btn btn-error">
              Logout
            </button>
          </>
        </ul>
      </div>
    </div>
  );
};

export default DashboardLayout;
