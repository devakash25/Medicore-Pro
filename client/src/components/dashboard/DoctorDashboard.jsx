import { useEffect, useState } from "react";
import {
  getDoctorAppointments,
  updateAppointmentStatus,
} from "../../services/doctorDashboardService";

const DoctorDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  const fetchData = async () => {
    try {
      setLoading(true);
      const data = await getDoctorAppointments(token);
      setAppointments(Array.isArray(data) ? data : []);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleStatus = async (id, status) => {
    try {
      await updateAppointmentStatus(id, status, token);
      fetchData();
    } catch (err) {
      alert(err.message);
    }
  };

  const pending = appointments.filter(
    (a) => a.status === "pending"
  ).length;

  const confirmed = appointments.filter(
    (a) => a.status === "confirmed"
  ).length;

  const completed = appointments.filter(
    (a) => a.status === "completed"
  ).length;

  return (
    <div className="min-h-screen bg-slate-100 p-6">

      <h1 className="text-3xl font-bold mb-6">
        Doctor Dashboard
      </h1>

      {/* Analytics */}

      <div className="grid md:grid-cols-4 gap-4 mb-8">

        <div className="bg-white p-5 rounded-2xl shadow">
          <p className="text-gray-500">Total Patients</p>
          <h2 className="text-3xl font-bold">
            {appointments.length}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow">
          <p className="text-gray-500">Pending</p>
          <h2 className="text-3xl font-bold text-yellow-600">
            {pending}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow">
          <p className="text-gray-500">Confirmed</p>
          <h2 className="text-3xl font-bold text-green-600">
            {confirmed}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow">
          <p className="text-gray-500">Completed</p>
          <h2 className="text-3xl font-bold text-blue-600">
            {completed}
          </h2>
        </div>

      </div>

      {/* Appointments */}

      <div className="grid gap-4">

        {loading ? (
          <div className="bg-white p-8 rounded-xl shadow">
            Loading...
          </div>
        ) : appointments.length === 0 ? (
          <div className="bg-white p-8 rounded-xl shadow">
            No appointments assigned.
          </div>
        ) : (
          appointments.map((a) => (
            <div
              key={a._id}
              className="bg-white p-5 rounded-2xl shadow"
            >
              <div className="flex flex-col md:flex-row justify-between">

                <div>

                  <h2 className="font-bold text-lg">
                    {a.userId?.name}
                  </h2>

                  <p className="text-gray-500">
                    {a.userId?.email}
                  </p>

                  <p className="mt-2">
                    <b>Reason:</b> {a.reason}
                  </p>

                  <p>
                    <b>Date:</b> {a.date}
                  </p>

                  <p>
                    <b>Time:</b> {a.time}
                  </p>

                  <p>
                    <b>Status:</b> {a.status}
                  </p>

                </div>

                <div className="flex gap-2 mt-4 md:mt-0">

                  <button
                    onClick={() =>
                      handleStatus(
                        a._id,
                        "confirmed"
                      )
                    }
                    className="bg-green-600 text-white px-4 py-2 rounded-lg"
                  >
                    Confirm
                  </button>

                  <button
                    onClick={() =>
                      handleStatus(
                        a._id,
                        "rejected"
                      )
                    }
                    className="bg-red-600 text-white px-4 py-2 rounded-lg"
                  >
                    Reject
                  </button>

                  <button
                    onClick={() =>
                      handleStatus(
                        a._id,
                        "completed"
                      )
                    }
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                  >
                    Complete
                  </button>

                </div>

              </div>
            </div>
          ))
        )}

      </div>

    </div>
  );
};

export default DoctorDashboard;