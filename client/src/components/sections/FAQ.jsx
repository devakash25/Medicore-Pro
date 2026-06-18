const faqs = [
  {
    q: "How do I book an appointment?",
    a: "Select a doctor, choose a time slot, and confirm your booking instantly.",
  },
  {
    q: "Are online consultations available?",
    a: "Yes, you can consult doctors via video call from anywhere.",
  },
  {
    q: "Is my medical data secure?",
    a: "Yes, all data is encrypted and stored securely.",
  },
  {
    q: "Can I cancel or reschedule?",
    a: "Yes, appointments can be managed from your dashboard.",
  },
];

const FAQ = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center">
          Frequently Asked <span className="text-blue-600">Questions</span>
        </h2>

        <div className="mt-12 space-y-6">
          {faqs.map((item, i) => (
            <div
              key={i}
              className="border rounded-xl p-5 hover:shadow-md transition"
            >
              <h3 className="font-semibold text-lg">
                {item.q}
              </h3>
              <p className="text-gray-600 mt-2">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;