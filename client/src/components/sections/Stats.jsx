import { MotionDiv, container, fadeUp } from "../ui/motion";

const Stats = () => {
  const stats = [
    {
      value: "500+",
      label: "Expert Doctors",
      icon: "👨‍⚕️",
    },
    {
      value: "10K+",
      label: "Happy Patients",
      icon: "😊",
    },
    {
      value: "25K+",
      label: "Appointments",
      icon: "📅",
    },
    {
      value: "50+",
      label: "Partner Hospitals",
      icon: "🏥",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-800">
            Trusted Healthcare Platform
          </h2>

          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            Thousands of patients trust Medicare Pro
            for appointments, consultations and
            healthcare management.
          </p>
        </div>

        <MotionDiv
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {stats.map((item, index) => (
            <MotionDiv
              key={index}
              variants={fadeUp}
              className="
                bg-white
                rounded-3xl
                shadow-lg
                hover:shadow-2xl
                transition-all
                duration-300
                p-8
                text-center
                border
                border-slate-100
              "
            >
              <div className="text-5xl mb-4">
                {item.icon}
              </div>

              <h3 className="text-4xl font-bold text-blue-600">
                {item.value}
              </h3>

              <p className="mt-3 text-gray-600 font-medium">
                {item.label}
              </p>
            </MotionDiv>
          ))}
        </MotionDiv>

      </div>
    </section>
  );
};

export default Stats;