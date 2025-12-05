

import TestNaturalisationlogo from "/image/TestNaturalisationlogo.png"
import { 
  FaPhone, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaFacebookF, 
  FaTwitter, 
  FaInstagram, 
  FaLinkedinIn 
} from "react-icons/fa";

export default function ContactFooter() {
  return (
    <footer id="contact" className="bg-white border-t border-gray-300">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-12 flex flex-col md:flex-row md:flex-wrap justify-between gap-10">

        {/* Logo */}
        <div className="" >
          <img
            src={TestNaturalisationlogo}
            className="w-32 h-auto sm:w-40 md:w-60 object-contain -ml-2 md:ml-0  "
            alt="Logo"
          />
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Contact</h2>

          <div className="space-y-6">
            <div className="flex items-start gap-3">
              <FaPhone className="w-5 h-5 text-gray-800 mt-1" />
              <span className="text-gray-800">(684) 555-0102</span>
            </div>

            <div className="flex items-start gap-3">
              <FaEnvelope className="w-5 h-5 text-gray-800 mt-1" />
              <span className="text-gray-800">georgia.young@example.com</span>
            </div>

            <div className="flex items-start gap-3">
              <FaMapMarkerAlt className="w-5 h-5 text-gray-800 mt-1" />
              <div className="text-gray-800">
                <p>3891 Ranchview Dr.</p>
                <p>Richardson, California</p>
                <p>62639</p>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter + Social */}
        <div>
          <h3 className="text-base font-bold mb-4 tracking-wide">
            SUBSCRIBE TO THE NEWSLETTER
          </h3>

          {/* Email + Button */}
          <div className="flex flex-row sm:items-center  mb-8">
            <input
              type="email"
              placeholder="example@mail.com"
              className="flex px-5.5  py-2 border border-[#020202] placeholder-[#575757] text-sm focus:outline-none"
            />
            <button className="px-4 py-2 border border-gray-800 bg-white text-gray-800 font-semibold text-sm hover:bg-gray-100 transition">
              OK
            </button>
          </div>

          <h3 className="text-sm font-bold mb-4">Social Media</h3>

          {/* Social Icons */}
          <div className="flex  gap-3">
            {[
              FaFacebookF,
              FaTwitter,
              FaInstagram,
              FaLinkedinIn
            ].map((Icon, i) => (
              <a
                key={i}
                className="w-10 h-10 bg-[#00003D] text-white flex items-center justify-center rounded hover:bg-[#0000a8] transition cursor-pointer"
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-300 py-6">
        <div className="max-w-7xl mx-auto px-6  flex flex-col sm:flex-row justify-between items-center  gap-3 ">

          <p className="text-gray-700 text-sm">© 2025 TESTNATURALISATION</p>

          <div className="flex gap-6 text-sm mt-2 sm:mt-0  md:pr-19">
            <a href="#" className="text-[#000091]">Imprint</a>
            <a href="#" className="text-[#000091] ">Privacy Policy</a>
            <a href="#" className="text-[#000091] ">Terms and Conditions</a>
          </div>

        </div>
      </div>
    </footer>
  );
}
