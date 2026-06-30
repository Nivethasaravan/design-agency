import Image from "next/image";

const projects = [
  {
    title: "Luxury Hotel Website",
    image: "/images/project1.jpg",
  },
  {
    title: "Restaurant Landing Page",
    image: "/images/project2.jpg",
  },
  {
    title: "Interior Design Studio",
    image: "/images/project3.jpg",
  },
  {
    title: "Fashion Brand",
    image: "/images/project4.jpg",
  },
  {
    title: "Creative Portfolio",
    image: "/images/project5.jpg",
  },
  {
    title: "Coffee Shop Website",
    image: "/images/project6.jpg",
  },
];

export default function Portfolio() {
  return (
 <section id="portfolio" className="py-20 bg-[#111111]">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-[#C9A063] mb-12">
          Recent Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project, index) => (

            <div
              key={index}
              className="bg-[#1A1A1A] rounded-xl overflow-hidden border border-[#3A3127] hover:border-[#C9A063] transition duration-300"
            >

              <div className="overflow-hidden">

                <Image
                  src={project.image}
                  alt={project.title}
                  width={500}
                  height={350}
                  className="w-full h-60 object-cover hover:scale-110 transition duration-500"
                />

              </div>

              <div className="p-5">

                <h3 className="text-xl font-semibold text-white">
                  {project.title}
                </h3>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}