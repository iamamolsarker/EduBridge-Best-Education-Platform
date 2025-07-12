import React from "react";
import { Outlet } from "react-router";
import loginSide from "../../assets/loginSide.png";
import bannerBg from "../../assets/banner-bg.png";
import Logo from "../../Shared/Logo/Logo";

const AuthLayout = () => {
  return (
    <div className="min-h-screen p-5"
    style={{
            backgroundImage: `url(${bannerBg})`,
            backgroundPosition: "center",
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
          }}>
      <div>
        <Logo/>
      </div>
      <div className="flex justify-center items-center">
        <div className="w-[650px]">
        <Outlet />
      </div>
      <div className="w-[650px]">
        <img src={loginSide} alt="" className="w-full" />
      </div>
      </div>
    </div>
  );
};

export default AuthLayout;
