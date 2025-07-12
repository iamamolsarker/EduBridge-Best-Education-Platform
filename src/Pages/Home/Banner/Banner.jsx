import React from "react";
import bannerBg from "../../../assets/banner-bg.png";
import sideImg from "../../../assets/sideImg.avif";

const Banner = () => {
  return (
    <section
      className=""
      style={{
        backgroundImage: `url(${bannerBg})`,
        backgroundPosition: "center",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className=" min-h-screen max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-center gap-6 lg:justify-between p-5">
        <div className="flex flex-col gap-5 items-start pt-14 md:pt-0">
          <h1 className="text-4xl lg:text-6xl font-bold">
            Study Smarter with EduBridge
          </h1>
          <p className="text-xl ">
            Connect with tutors, join sessions, and master your subjects.
          </p>
          <button className="bg-linear-to-bl from-violet-500 to-fuchsia-500 text-white px-5 py-3 rounded-xl">
            Browse Session
          </button>
        </div>
        <div>
          <img src={sideImg} alt="" className="w-full" />
        </div>
      </div>
    </section>
  );
};

export default Banner;
