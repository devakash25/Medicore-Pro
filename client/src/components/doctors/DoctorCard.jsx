const DoctorCard = ({ doctor, onBook }) => {
  return (
    <div className="bg-white rounded-3xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden group">

      {/* Doctor Image */}
      <div className="relative">

        <img
          src={
            doctor.image ||
            "https://via.placeholder.com/400x300?text=Doctor"
          }
          alt={doctor.name}
          className="w-full h-64 object-cover group-hover:scale-105 transition duration-300"
        />

        <span className="absolute top-4 right-4 bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
          Available
        </span>

      </div>

      {/* Content */}
      <div className="p-5">

        <h3 className="text-xl font-bold text-gray-800">
          Dr. {doctor.name}
        </h3>

        <p className="text-blue-600 font-medium mt-1">
          {doctor.specialization ||
            doctor.specialty ||
            "General Physician"}
        </p>

        <div className="flex items-center gap-2 mt-3">
          <span className="text-yellow-500">
            ⭐⭐⭐⭐⭐
          </span>

          <span className="text-sm text-gray-500">
            4.9 Rating
          </span>
        </div>

        <p className="text-gray-500 mt-3 text-sm">
          Experience:
          <span className="font-medium text-gray-700 ml-1">
            {doctor.experience || "5 Years"}
          </span>
        </p>

        <p className="text-gray-500 text-sm mt-1">
          Consultation Available
        </p>

        <button
          onClick={() => onBook(doctor)}
          className="mt-5 w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
        >
          Book Appointment
        </button>

      </div>

    </div>
  );
};

export default DoctorCard;