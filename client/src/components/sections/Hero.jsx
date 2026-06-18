import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  const handleLearnMore = () => {
    const section = document.getElementById("services");

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="min-h-[90vh] flex items-center bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">

        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
            #1 Digital Healthcare Platform
          </span>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight mt-6 text-slate-800">
            Healthcare
            <span className="text-blue-600">
              {" "}Made Smarter
            </span>
          </h1>

          <p className="text-gray-600 text-lg mt-6 leading-relaxed">
            Book appointments, consult trusted doctors,
            manage medical records and access quality
            healthcare from anywhere with Medicare Pro.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <button
              onClick={() => navigate("/appointments")}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold shadow-lg transition"
            >
              Book Appointment
            </button>

            <button
              onClick={handleLearnMore}
              className="border border-gray-300 hover:bg-gray-100 px-8 py-4 rounded-xl font-semibold transition"
            >
              Explore Services
            </button>
          </div>

          <div className="flex gap-8 mt-12">
            <div>
              <h3 className="text-3xl font-bold text-blue-600">
                10K+
              </h3>
              <p className="text-gray-500">
                Patients
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-blue-600">
                500+
              </h3>
              <p className="text-gray-500">
                Doctors
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-blue-600">
                24/7
              </h3>
              <p className="text-gray-500">
                Support
              </p>
            </div>
          </div>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <img
            src="https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=900&q=80"
            alt="Healthcare"
            className="rounded-3xl shadow-2xl w-full object-cover"
          />
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;