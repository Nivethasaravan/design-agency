import {
  FaPalette,
  FaLaptopCode,
  FaBullhorn,
  FaPenNib,
} from "react-icons/fa";

export default function Services() {
  const services = [
    {
      icon: <FaPalette />,
      title: "UI/UX Design",
      description:
        "Creating elegant, intuitive, and user-friendly interfaces for modern businesses.",
    },
    {
      icon: <FaLaptopCode />,
      title: "Web Development",
      description:
        "Building responsive and high-performance websites using modern technologies.",
    },
    {
      icon: <FaPenNib />,
      title: "Brand Identity",
      description:
        "Creating memorable brands that connect with customers and stand out.",
    },
    {
      icon: <FaBullhorn />,
      title: "Digital Marketing",
      description:
        "Helping businesses grow with SEO, social media, and digital campaigns.",
    },
  ];

  return (
    <section
      id="services"
      className="bg-[#0f0f0f] py-24"
    >
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center text-white">
          Our
          <span className="text-[#C9A063]"> Services</span>
        </h2>

        <p className="text-center text-gray-400 mt-4 mb-16">
          Premium digital services crafted to elevate your business.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {services.map((service, index) => (
            <div
              key={index}
              className="bg-[#181818] border border-[#3A3127]
              rounded-2xl p-8 text-center
              hover:border-[#C9A063]
              hover:-translate-y-2
              transition duration-300"
            >

              <div className="flex justify-center">

                <div
                  className="w-20 h-20 rounded-full
                  bg-[#222222]
                  border border-[#C9A063]
                  flex items-center justify-center
                  text-[#C9A063]
                  text-3xl"
                >
                  {service.icon}
                </div>

              </div>

              <h3 className="text-white text-2xl font-semibold mt-8">
                {service.title}
              </h3>

              <p className="text-gray-400 mt-5 leading-8">
                {service.description}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}