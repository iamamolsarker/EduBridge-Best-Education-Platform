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
      <div className=" min-h-screen max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex flex-col gap-5 items-start">
          <h1>Study Smarter with EduBridge</h1>
          <p>Connect with tutors, join sessions, and master your subjects.</p>
          <button>Browse Session</button>
        </div>
        <div>
          <img src={sideImg} alt="" className="w-full" />
        </div>
      </div>
    </section>
  );
};

export default Banner;
