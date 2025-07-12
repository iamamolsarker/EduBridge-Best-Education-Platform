import React from "react";
import { FaBookOpenReader } from "react-icons/fa6";
import { Link } from "react-router";

const Logo = () => {
  return (
    <Link to='/' className="flex gap-1 items-center">
      <span className="flex items-center justify-center w-[45px] h-[45px] rounded-full bg-linear-to-bl from-violet-500 to-fuchsia-500">
        <FaBookOpenReader color="white" size={22} />
      </span>{" "}
      <span className="noto-serif text-transparent font-bold text-2xl bg-linear-to-bl from-violet-500 to-fuchsia-500 bg-clip-text">
        EduBridge
      </span>
    </Link>
  );
};

export default Logo;
