import Image from "next/image";
import Navbar from "./Navbar";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-screen overflow-hidden"
    >
        <Navbar />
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
