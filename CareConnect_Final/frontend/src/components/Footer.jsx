import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <div className="md:mx-10">
      <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10  mt-40 text-sm">
        <div>
          <img className="mb-5 w-40" src={assets.logo} alt="" />
          <p className="w-full md:w-2/3 text-gray-600 leading-6">
            CareConnect is a web-based medical appointment system that
            streamlines booking and managing clinic appointments. It offers
            secure, role-based access for patients, doctors, and admins, with
            features like online scheduling, status tracking, and automated
            email notifications. Built with Node.js, Express, and MongoDB, the
            system improves clinic efficiency and enhances the patient
            experience.
          </p>
        </div>

        <div>
          <p className="text-xl font-medium mb-5">GET IN TOUCH</p>
          <ul className="flex flex-col gap-2 text-blue-600">
            <li>
              <a 
                href="mailto:careconnect371@gmail.com"
                className="hover:text-primary transition-colors"
              >
                careconnect371@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div>
        <hr />
        <p className="py-5 text-sm text-center">
          Copyright 2025 @ CareConnect - All Right Reserved. by Team SyntaxSquad
        </p>
      </div>
    </div>
  );
};

export default Footer;
