import { motion } from "framer-motion";

const services = [
  {
    icon: "🩺",
    title: "Online Consultation",
    desc:
      "Connect instantly with certified healthcare professionals.",
  },
  {
    icon: "📅",
    title: "Appointment Booking",
    desc:
      "Book appointments with specialists in just a few clicks.",
  },
  {
    icon: "📋",
    title: "Medical Records",
    desc:
      "Securely manage and access all health records online.",
  },
  {
    icon: "🚑",
    title: "Emergency Support",
    desc:
      "Fast emergency healthcare assistance whenever needed.",
  },
];

const Services = () => {
  return (
    <section
      id="services"
      className="py-20 bg-slate-50"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">
          <h2 className="text-4xl font-bold">
            Our Healthcare Services
          </h2>

          <p className="text-gray-500 mt-4">
            Everything you need for a modern healthcare experience
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-14">

          {services.map((service, index) => (
            <motion.div
              key={index}
              whileHover={{
                scale: 1.05,
              }}
              className="
                bg-white
                rounded-3xl
                p-8
                shadow-lg
                hover:shadow-2xl
                transition
              "
            >
              <div className="text-5xl">
                {service.icon}
              </div>

              <h3 className="text-xl font-bold mt-5">
                {service.title}
              </h3>

              <p className="text-gray-600 mt-3 leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Services;