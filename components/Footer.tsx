import { FaFacebookF, FaInstagram, FaLinkedinIn, FaGithub } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#0B0B0B] border-t border-[#3A3127] text-white py-10">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-3 gap-8">

          {/* Logo & About */}
          <div>
            <h2 className="text-3xl font-bold text-[#C9A063]">
              CREATIVE STUDIO
            </h2>

            <p className="text-gray-400 mt-3">
              We create premium websites and digital experiences
              that help businesses grow.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold text-[#C9A063] mb-4">
              Quick Links
            </h3>

            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-[#C9A063]">Home</a></li>
              <li><a href="#services" className="hover:text-[#C9A063]">Services</a></li>
              <li><a href="#portfolio" className="hover:text-[#C9A063]">Portfolio</a></li>
              <li><a href="#contact" className="hover:text-[#C9A063]">Contact</a></li>
            </ul>
          </div>

          {/* Social Icons */}
          <div>
            <h3 className="text-xl font-semibold text-[#C9A063] mb-4">
              Follow Us
            </h3>

            <div className="flex gap-4">

              <a
                href="#"
                className="bg-[#1A1A1A] p-3 rounded-full hover:bg-[#C9A063] hover:text-black transition"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="bg-[#1A1A1A] p-3 rounded-full hover:bg-[#C9A063] hover:text-black transition"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="bg-[#1A1A1A] p-3 rounded-full hover:bg-[#C9A063] hover:text-black transition"
              >
                <FaLinkedinIn />
              </a>

              <a
                href="#"
                className="bg-[#1A1A1A] p-3 rounded-full hover:bg-[#C9A063] hover:text-black transition"
              >
                <FaGithub />
              </a>

            </div>
          </div>

        </div>

        <hr className="border-[#3A3127] my-8" />

        <p className="text-center text-gray-500">
          © 2026 CS Design Studio. All Rights Reserved.
        </p>

      </div>
    </footer>
  );
}