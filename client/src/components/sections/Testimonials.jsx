const testimonials = [
  {
    name: "Amit Verma",
    feedback:
      "Booking appointments has never been this easy. The platform is smooth and fast.",
  },
  {
    name: "Neha Singh",
    feedback:
      "I consulted a specialist within minutes. Amazing healthcare experience!",
  },
  {
    name: "Rahul Mehta",
    feedback:
      "Digital reports and follow-ups saved me so much time.",
  },
];

const Testimonials = () => {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold">
          What <span className="text-blue-600">Patients Say</span>
        </h2>

        <p className="text-gray-600 mt-4">
          Real experiences from real users
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-12">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition"
            >
              <p className="text-gray-600 italic">"{t.feedback}"</p>
              <h4 className="mt-4 font-semibold text-blue-600">
                - {t.name}
              </h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;