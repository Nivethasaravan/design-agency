import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-screen overflow-hidden"
    >
      Background Image
      <Image
        src="/images/hero.jpg"
        alt="Creative Studio"
        fill
        priority
        className="object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/*  NAVBAR  */}


<nav className="fixed top-0 left-0 w-full z-50 bg-black/60 backdrop-blur-md border-b border-[#3A3127]">

      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-1">

          {/* Logo */}

          <a href="#home" className="flex items-center">

          <Image
  src="/images/logo.png"
  alt="Creative Studio Logo"
  width={80}
  height={80}
  className="rounded-e-full object-cover"
/>

          </a>

          {/* Menu */}

          <ul className="hidden md:flex items-center gap-12 text-white font-medium text-base">

            <li>
              <a
                href="#home"
                className="hover:text-[#C9A063] transition duration-300"
              >
                Home
              </a>
            </li>

            <li>
              <a
                href="#services"
                className="hover:text-[#C9A063] transition duration-300"
              >
                Services
              </a>
            </li>

            <li>
              <a
                href="#portfolio"
                className="hover:text-[#C9A063] transition duration-300"
              >
                Portfolio
              </a>
            </li>

            <li>
              <a
                href="#contact"
                className="hover:text-[#C9A063] transition duration-300"
              >
                Contact
              </a>
            </li>

          </ul>

          {/* Get Started Button */}

          <a
            href="#contact"
            className="hidden md:inline-flex items-center bg-[#C9A063] text-black font-semibold px-5 py-2 rounded-lg hover:bg-[#D8B67A] transition"
          >
            Get Started
          </a>

        </div>

      </nav>

      {/*HERO CONTENT  */}

      <div className="relative z-20 flex items-center h-full">

        <div className="max-w-7xl mx-auto px-8">

          <h2 className="text-6xl md:text-7xl font-bold text-white leading-tight">

            Crafting

            <br />

            <span className="text-[#C9A063]">
              Digital Experiences
            </span>

          </h2>

          <p className="text-gray-300 text-xl mt-8 max-w-xl leading-9">

            We design premium websites, modern branding,
            and digital experiences that help businesses
            grow and stand out.

          </p>

          <div className="mt-10 flex gap-6">

            <a
              href="#portfolio"
              className="bg-[#C9A063] text-black px-8 py-4 rounded-lg font-semibold hover:bg-[#D8B67A] transition"
            >
              View Work
            </a>

            <a
              href="#contact"
              className="border border-[#C9A063] text-[#C9A063] px-8 py-4 rounded-lg hover:bg-[#C9A063] hover:text-black transition"
            >
              Contact Us
            </a>

          </div>

        </div>

      </div>

    </section>
  );
}