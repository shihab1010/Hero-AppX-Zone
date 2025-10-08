import React from "react";
import logoImg from "../../assets/logo.png";

const Footer = () => {
  return (
    <div className="bg-black text-gray-300 px-6 py-12 pt-10">
      <div className="max-w-11/12 mx-auto">
        <div className="grid md:grid-cols-5 gap-8 items-start">
          <div className="">
            <div className="flex items-center space-x-1 text-white">
              <img className="w-[40px] h-[40px]" src={logoImg} alt="" />
              <a className=" text-xl text-transparent bg-clip-text bg-gradient-to-r from-[#632EE3] to-[#9F62F2] ">
                {" "}
                HERO.IO
              </a>
            </div>
            <p className="text-sm  max-w-md">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s, when an unknown printer took a galley of
              type and scrambled it to make a type specimen book.
            </p>
          </div>

          <div className="">
            <h4 className="text-white text-sm font-medium mb-3">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-white">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Our Mission
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Contact Sales
                </a>
              </li>
            </ul>
          </div>

          <div className="">
            <h4 className="text-white text-sm font-medium mb-3">Services</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-white">
                  Products & Services
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Customer Stories
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Download Apps
                </a>
              </li>
            </ul>
          </div>

          <div className="">
            <h4 className="text-white text-sm font-medium mb-3">Information</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-white">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Join Us
                </a>
              </li>
            </ul>
          </div>

          <div className="">
            <h4 className="text-white text-sm font-medium mb-3">
              Social Links
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <span className="w-6 h-6 flex items-center justify-center rounded-full bg-white text-black text-xs font-bold">
                  X
                </span>
                <span>@hero-appx-zone</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-6 h-6 flex items-center justify-center rounded-full bg-white text-black text-xs font-bold">
                  in
                </span>
                <span>@hero-appx-zone</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-6 h-6 flex items-center justify-center rounded-full bg-white text-black text-xs font-bold">
                  f
                </span>
                <span>@hero-appx-zone</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-6 h-6 flex items-center justify-center rounded-full bg-white text-gray-950 text-xs font-bold">
                  ✉
                </span>
                <span>hero-appx-zone@hero.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-6">
          <p className="text-center text-xs text-white-500">
            © 2025 Hero-AppX-Zone. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
