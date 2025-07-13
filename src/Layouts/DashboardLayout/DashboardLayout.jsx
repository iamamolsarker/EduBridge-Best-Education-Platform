import React from 'react';
import { Link, Outlet } from 'react-router';

const DashboardLayout = () => {
    return (
        <div className="drawer lg:drawer-open">
  <input id="dashboard-drawer" type="checkbox" className="drawer-toggle" />
  <div className="drawer-content flex flex-col">
    {/* Navbar (Sticky top bar) */}
    <div className="w-full navbar bg-base-300 lg:hidden">
      <div className="flex-none">
        <label htmlFor="dashboard-drawer" className="btn btn-square btn-ghost">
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
      <div className="flex-1 px-2 mx-2">Dashboard</div>
    </div>

    {/* Main Page Content */}
    <div className="p-4">
      <Outlet></Outlet>
    </div>
  </div>

  {/* Sidebar */}
  <div className="drawer-side">
    <label htmlFor="dashboard-drawer" className="drawer-overlay lg:hidden"></label>
    <ul className="menu p-4 w-80 min-h-full bg-base-200 text-base-content">
      {/* Sidebar content */}
      <li><Link to="/dashboard">Dashboard</Link></li>
      <li><Link to="/dashboard/users">Users</Link></li>
    </ul>
  </div>
</div>
    );
};

export default DashboardLayout;