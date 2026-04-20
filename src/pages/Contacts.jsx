import { IoCallOutline } from 'react-icons/io5';
import { MdOutlineEmail } from 'react-icons/md';

function Contacts() {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 font-poppins">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* LEFT: Contact Info */}
        <div className="bg-white rounded-xl shadow-md p-6 flex flex-col gap-6">
          {/* Call */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <div className="bg-red-500 p-2 rounded-full">
                <IoCallOutline className="text-xl text-white" />
              </div>
              <h2 className="text-lg font-semibold">Call To Us</h2>
            </div>

            <div className="text-gray-600 text-sm">
              <p>Available 24/7</p>
              <p>Phone: +92 311 000 00 00</p>
            </div>
          </div>

          <hr />

          {/* Email */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <div className="bg-red-500 p-2 rounded-full">
                <MdOutlineEmail className="text-xl text-white" />
              </div>
              <h2 className="text-lg font-semibold">Write To Us</h2>
            </div>

            <div className="text-gray-600 text-sm">
              <p>We reply within 24 hours</p>
              <p>bloomheaven@gmail.com</p>
              <p>bloomheaven@gmail.com</p>
            </div>
          </div>
        </div>

        {/* RIGHT: Form */}
        <div className="bg-white rounded-xl shadow-md p-6 lg:col-span-2">
          <h1 className="text-xl font-semibold mb-4">Enter Your Details</h1>

          <form className="flex flex-col gap-5">
            {/* Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="Your Name"
                className="bg-gray-100 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-red-400"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="bg-gray-100 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-red-400"
              />
              <input
                type="text"
                placeholder="Your Phone"
                className="bg-gray-100 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-red-400"
              />
            </div>

            {/* Message */}
            <textarea
              className="bg-gray-100 p-3 rounded-lg h-40 focus:outline-none focus:ring-2 focus:ring-red-400"
              placeholder="Enter your message..."
            ></textarea>

            {/* Button */}
            <div className="flex justify-end">
              <button className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transition">
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contacts;
