import { NavLink } from 'react-router';
import { CiInstagram } from 'react-icons/ci';
import { FaFacebookF } from 'react-icons/fa';
import { CgMail } from 'react-icons/cg';
import { PiTelegramLogoDuotone } from 'react-icons/pi';

function Footer() {
  return (
    <>
      <div className="bg-gray-100 border-t border-gray-300 px-6 md:px-14 py-10">
        <div className="flex flex-col md:flex-row justify-between gap-10">
          {/* Left Div */}
          <div className="flex flex-col gap-6">
            <NavLink to="/" className="text-2xl font-bold text-gray-800">
              Bloom Heaven
            </NavLink>

            <div className="flex gap-6 text-xl text-gray-600">
              <CiInstagram className="hover:text-pink-500 cursor-pointer transition" />
              <FaFacebookF className="hover:text-blue-600 cursor-pointer transition" />
              <CgMail className="hover:text-red-500 cursor-pointer transition" />
              <PiTelegramLogoDuotone className="hover:text-sky-500 cursor-pointer transition" />
            </div>
          </div>
          {/* Right Div */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 w-full md:w-auto">
            <div>
              <h1 className="text-lg font-semibold mb-3 text-gray-800">Categories</h1>
              <div className="flex flex-col gap-2 text-gray-600">
                <NavLink to="/about" className="hover:text-black transition">
                  About Us
                </NavLink>
                <NavLink to="/catalog" className="hover:text-black transition">
                  Catalog
                </NavLink>
                <NavLink to="/contact" className="hover:text-black transition">
                  Contact
                </NavLink>
              </div>
            </div>

            <div>
              <h1 className="text-lg font-semibold mb-3 text-gray-800">Support</h1>
              <div className="flex flex-col gap-2 text-gray-600">
                <p className="hover:text-black cursor-pointer">Delivery & Payment</p>
                <p className="hover:text-black cursor-pointer">Help & Support</p>
                <p className="hover:text-black cursor-pointer">24/7 Services</p>
              </div>
            </div>

            <div>
              <h1 className="text-lg font-semibold mb-3 text-gray-800">+92 311 000 00 00</h1>
              <div className="flex flex-col gap-2 text-gray-600">
                <p>bloomheaven@gmail.com</p>
                <p>Rawalpindi, Pakistan</p>
                <p>10:00 - 19:00</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Bottom Div */}
      <div className="bg-gray-200 text-center py-4 text-sm text-gray-600">
        Bloom Heaven © 2026. All rights reserved.
      </div>
    </>
  );
}

export default Footer;
