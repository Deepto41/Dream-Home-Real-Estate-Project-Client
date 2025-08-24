import React from "react";
import { FaFacebookF, FaLinkedin, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer sm:footer-horizontal bg-neutral text-neutral-content p-2">
      <nav>
        <div className="flex flex-col justify-center items-center">
          <div>
            <img
              className="w-50 "
              src="/public/dream-home-abstract-house-real-estate-emblem-logo-design-vector-removebg-preview.png"
              alt=""
            />
            <div>
              <h2 className="lg:text-xl lg:font-bold ml-9 mb-6 pb-7">
                <span className="text-[#00B3F3]">Dream </span>
                <span className="text-[#F9B233]">Home</span>
              </h2>
            </div>
          </div>
        </div>
      </nav>
      <nav>
        <h6 className="footer-title">Company</h6>
        <a className="link link-hover">About us</a>
        <a className="link link-hover">Contact</a>
        <a className="link link-hover">Jobs</a>
        <a className="link link-hover">Press kit</a>
      </nav>
     <nav>
          <h6 className="footer-title">Follow Us</h6>
          <div className="grid grid-flow-col gap-4 items-center justify-center">
            <a href="https://www.facebook.com/share/16DsAGWHhJ/" target="blank">
              <FaFacebookF size={25} />
            </a>
            <a
              href="https://www.youtube.com/@ProgrammingHeroCommunity"
              target="blank"
            >
              <FaYoutube size={25} />
            </a>
            <a href="https://bd.linkedin.com/in/deeptodutta" target="blank">
              <FaLinkedin size={25} />
            </a>
          </div>
        </nav>
    </footer>
  );
};

export default Footer;
