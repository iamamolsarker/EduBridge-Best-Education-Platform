import React from "react";
import { Link } from "react-router";

const ForbiddenAccess = () => {
  return (
    <div className="flex items-center justify-center min-h-screen ">
      <div className="bg-gradient-to-r from-violet-500 to-fuchsia-500 bg-opacity-90 backdrop-blur-md rounded-2xl shadow-xl p-8 max-w-md text-center ">
        <h1 className="text-5xl font-bold text-gray-200 mb-4">403</h1>
        <h2 className="text-xl font-semibold text-gray-200 mb-2">Forbidden Access</h2>
        <p className="text-gray-200 mb-6">
          Sorry, you don’t have permission to view this page.
        </p>
        
      </div>
    </div>
  );
};

export default ForbiddenAccess;
