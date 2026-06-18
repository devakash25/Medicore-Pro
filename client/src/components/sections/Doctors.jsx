import { motion } from "framer-motion";

const doctors = [
  {
    name: "Dr. Rajesh Sharma",
    specialty: "Cardiologist",
    experience: "12+ years",
  },
  {
    name: "Dr. Priya Verma",
    specialty: "Dermatologist",
    experience: "8+ years",
  },
  {
    name: "Dr. Amit Singh",
    specialty: "Neurologist",
    experience: "10+ years",
  },
  {
    name: "Dr. Neha Gupta",
    specialty: "Pediatrician",
    experience: "6+ years",
  },
];

const Doctors = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold">
          Featured <span className="text-blue-600">Doctors</span>
        </h2>

        <p className="text-gray-600 mt-4">
          Consult top-rated specialists online
        </p>

        {/* GRID WRAPPER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12"
        >
          {doctors.map((doc, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-slate-50 p-6 rounded-2xl shadow-md"
            >
              <div className="w-16 h-16 bg-blue-100 rounded-full mx-auto mb-4"></div>

              <h3 className="text-lg font-semibold">{doc.name}</h3>
              <p className="text-blue-600">{doc.specialty}</p>
              <p className="text-gray-500 text-sm mt-2">
                {doc.experience}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Doctors;