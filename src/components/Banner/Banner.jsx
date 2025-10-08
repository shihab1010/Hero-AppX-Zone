import React from "react";
import { Link } from "react-router";
import playStore from "../../assets/googleplay.png";
import appStore from "../../assets/appstore.png";
import homeImg from "../../assets/Hero.png";
import Apps from "../Apps/Apps";

const Banner = () => {
  return (
    <div className="pt-10 ">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold text-center">
          We Build <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#632EE3] to-[#9F62F2] ">
            Productive{" "}
          </span>
          Apps
        </h1>
        <p className="text-center text-[#627382]">
          At HERO.IO, we craft innovative apps designed to make everyday life
          simpler, smarter, and more exciting. <br />
          Our goal is to turn your ideas into digital experiences that truly
          make an impact.
        </p>
      </div>
      <div className=" flex items-center justify-center space-x-4 mt-3">
        <Link to="https://play.google.com/store/apps?hl=en">
          <button className="flex items-center  font-bold border border-gray-400 p-5">
            <img className="w-[30px] h-[30px] mr-2" src={playStore} alt="" />
            Google Play
          </button>
        </Link>
        <Link to="https://www.apple.com/app-store/">
          <button className="flex items-center  font-bold border border-gray-400 p-5">
            <img className="w-[30px] h-[30px] mr-2" src={appStore} alt="" />
            App Store
          </button>
        </Link>
      </div>
      <div className="flex items-center justify-center mt-5">
        <img src={homeImg} alt="" />
      </div>
      <div className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] p-8">
        <h1 className="text-2xl font-bold text-white text-center">
          Trusted by Millions, Built for You
        </h1>
        <div className="mt-5 flex items-center justify-center space-x-16">
          <div className="text-white text-center flex flex-col">
            <small>Total Downloads</small>
            <span className="text-3xl font-bold">29.6M</span>
            <small>21% more than last month</small>
          </div>
          <div className="text-white text-center flex flex-col">
            <small>Total Reviews</small>
            <span className="text-3xl font-bold">906K</span>
            <small>46% more than last month</small>
          </div>
          <div className="text-white text-center flex flex-col">
            <small>Active Apps</small>
            <span className="text-3xl font-bold">132+</span>
            <small>31 more will Launch</small>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
