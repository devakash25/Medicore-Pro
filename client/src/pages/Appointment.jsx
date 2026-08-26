import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { bookAppointment } from "../services/appointmentService";
import { getDoctors } from "../services/doctorService";
import { toast } from "react-toastify";

const Appointment = () => {
  const navigate = useNavigate();
  const [doctors, setDoctors] = useState([]);
  const [doctorId, setDoctorId] = useState("");
  const [date, setDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  });
  const [time, setTime] = useState("10:00");
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const data = await getDoctors();

        if (Array.isArray(data)) {
          setDoctors(data);
        }

        const selectedDoctor = JSON.parse(
          localStorage.getItem("selectedDoctor")
        );

        if (selectedDoctor?._id) {
          setDoctorId(selectedDoctor._id);
        }
      } catch (error) {
        console.log(error);
        toast.error("Failed to load doctors");
      }
    };

    fetchDoctors();
  }, []);

  const selectedDoctor = doctors.find(
    (doc) => doc._id === doctorId
  );

  const handleBookAppointment = async () => {
    if (!doctorId) {
      return toast.error("Please select a doctor");
    }

    if (!date) {
      return toast.error("Please select a date");
    }

    if (!time) {
      return toast.error("Please select a time");
    }

    if (!reason.trim()) {
      return toast.error("Please enter a reason");
    }

    try {
      setLoading(true);

      await bookAppointment(
        {
          doctorId,
          date,
          time,
          reason,
        },
        token
      );

      toast.success(
        "Appointment booked successfully 🎉"
      );

      localStorage.removeItem(
        "selectedDoctor"
      );

      navigate("/dashboard");
    } catch (error) {
      console.log(error);

      toast.error(
        error.message ||
          "Failed to book appointment"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-10 px-4">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold text-slate-800">
            Book Appointment
          </h1>

          <p className="text-gray-500 mt-3 text-lg">
            Connect with trusted healthcare professionals
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">

          {/* LEFT PANEL */}
          <div className="space-y-6">

            {/* Doctor Preview */}
            <div className="bg-white rounded-3xl shadow-lg p-6">

              <h2 className="text-xl font-bold mb-5">
                Doctor Details
              </h2>

              <div className="flex justify-center">
                <div className="w-24 h-24 rounded-full bg-blue-600 text-white flex items-center justify-center text-4xl">
                  👨‍⚕️
                </div>
              </div>

              {selectedDoctor ? (
                <div className="mt-5 text-center">

                  <h3 className="text-xl font-bold">
                    Dr. {selectedDoctor.name}
                  </h3>

                  <p className="text-blue-600 mt-1">
                    {selectedDoctor.specialization ||
                      "General Physician"}
                  </p>

                  <div className="mt-5 space-y-2 text-sm text-gray-600">
                    <p>⭐ 4.9 Patient Rating</p>
                    <p>🟢 Available for Consultation</p>
                    <p>🏥 Medicare Pro Specialist</p>
                  </div>

                </div>
              ) : (
                <p className="text-center text-gray-500 mt-5">
                  Select a doctor to view details
                </p>
              )}

            </div>

            {/* Summary */}
            <div className="bg-white rounded-3xl shadow-lg p-6">

              <h2 className="text-xl font-bold mb-4">
                Appointment Summary
              </h2>

              <div className="space-y-3 text-gray-600">

                <div className="flex justify-between">
                  <span>Doctor</span>
                  <span className="font-semibold">
                    {selectedDoctor
                      ? selectedDoctor.name
                      : "--"}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Date</span>
                  <span className="font-semibold">
                    {date || "--"}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Time</span>
                  <span className="font-semibold">
                    {time || "--"}
                  </span>
                </div>

              </div>

            </div>

          </div>

          {/* RIGHT PANEL */}
          <div className="lg:col-span-2">

            <div className="bg-white rounded-3xl shadow-lg p-8">

              <h2 className="text-2xl font-bold mb-8">
                Appointment Information
              </h2>

              {/* Doctor */}
              <div className="mb-6">

                <label className="block mb-2 font-medium">
                  Select Doctor
                </label>

                <select
                  value={doctorId}
                  onChange={(e) =>
                    setDoctorId(e.target.value)
                  }
                  className="w-full p-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">
                    Choose Doctor
                  </option>

                  {doctors.map((doctor) => (
                    <option
                      key={doctor._id}
                      value={doctor._id}
                    >
                      Dr. {doctor.name} (
                      {doctor.specialization})
                    </option>
                  ))}
                </select>

              </div>

              {/* Date & Time */}
              <div className="grid md:grid-cols-2 gap-6 mb-6">

                <div>
                  <label className="block mb-2 font-medium">
                    Appointment Date
                  </label>

                  <input
                    type="date"
                    value={date}
                    min={new Date().toISOString().split("T")[0]}
                    onChange={(e) =>
                      setDate(e.target.value)
                    }
                    className="w-full p-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block mb-2 font-medium">
                    Appointment Time
                  </label>

                  <input
                    type="time"
                    value={time}
                    onChange={(e) =>
                      setTime(e.target.value)
                    }
                    className="w-full p-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

              </div>

              {/* Reason */}
              <div>

                <label className="block mb-2 font-medium">
                  Reason For Visit
                </label>

                <textarea
                  rows="5"
                  value={reason}
                  onChange={(e) =>
                    setReason(e.target.value)
                  }
                  placeholder="Describe your symptoms or health concern..."
                  className="w-full p-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

              </div>

              {/* Button */}
              <button
                onClick={handleBookAppointment}
                disabled={loading}
                className="
                  w-full
                  mt-8
                  bg-blue-600
                  hover:bg-blue-700
                  text-white
                  py-4
                  rounded-xl
                  font-bold
                  text-lg
                  transition
                  disabled:opacity-50
                "
              >
                {loading
                  ? "Booking Appointment..."
                  : "Book Appointment 🚀"}
              </button>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default Appointment;