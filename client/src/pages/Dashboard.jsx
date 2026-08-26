import { useEffect, useState } from "react";

import {
  getUserAppointments,
  cancelAppointment,
} from "../services/patientDashboardService";

const Dashboard = () => {
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const token = localStorage.getItem("token");

  const [appointments, setAppointments] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const fetchAppointments = async () => {
    try {
      setLoading(true);

      const data =
        await getUserAppointments(token);

      console.log("PATIENT DATA:", data);

      setAppointments(data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCancel = async (id) => {
    try {
      await cancelAppointment(id, token);

      setAppointments((prev) =>
        prev.filter((a) => a._id !== id)
      );
    } catch (err) {
      alert(err.message);
    }
  };

  const totalAppointments =
    appointments.length;

  const completed =
    appointments.filter(
      (a) => a.status === "completed"
    ).length;

  const confirmed =
    appointments.filter(
      (a) => a.status === "confirmed"
    ).length;

  const doctorsConsulted = new Set(
    appointments.map(
      (a) => a.doctorId?._id
    )
  ).size;

  return (
    <div className="min-h-screen bg-slate-100 p-6">

      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-3xl p-8 shadow-lg mb-8">

        <h1 className="text-4xl font-bold">
          Welcome {user?.name} 👋
        </h1>

        <p className="mt-2 text-blue-100">
          Manage appointments and
          healthcare records.
        </p>

      </div>

      {/* Analytics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">

        <div className="bg-white rounded-2xl shadow p-6">
          <h3 className="text-gray-500">
            Total Appointments
          </h3>

          <p className="text-4xl font-bold mt-2">
            {totalAppointments}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow p-6">
          <h3 className="text-gray-500">
            Confirmed
          </h3>

          <p className="text-4xl font-bold text-green-600 mt-2">
            {confirmed}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow p-6">
          <h3 className="text-gray-500">
            Completed
          </h3>

          <p className="text-4xl font-bold text-blue-600 mt-2">
            {completed}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow p-6">
          <h3 className="text-gray-500">
            Doctors Consulted
          </h3>

          <p className="text-4xl font-bold text-purple-600 mt-2">
            {doctorsConsulted}
          </p>
        </div>

      </div>

      {/* Loading */}
      {loading && (
        <div className="bg-white rounded-2xl p-10 shadow">
          Loading appointments...
        </div>
      )}

      {/* Appointment History */}
      {!loading && (
        <div className="bg-white rounded-2xl shadow p-6">

          <h2 className="text-2xl font-bold mb-6">
            Appointment History
          </h2>

          {appointments.length === 0 ? (
            <div className="text-center py-10">

              <h3 className="text-xl font-semibold">
                No Appointments Found
              </h3>

              <p className="text-gray-500">
                Book your first appointment.
              </p>

            </div>
          ) : (
            <div className="space-y-4">

              {appointments.map((appt) => (
                <div
                  key={appt._id}
                  className="border rounded-xl p-5 hover:shadow-md transition"
                >

                  <div className="grid md:grid-cols-2 gap-3">

                    <p>
                      <b>Doctor:</b>{" "}
                      {appt.doctorId?.name}
                    </p>

                    <p>
                      <b>Specialization:</b>{" "}
                      {
                        appt.doctorId
                          ?.specialization
                      }
                    </p>

                    <p>
                      <b>Date:</b>{" "}
                      {appt.date}
                    </p>

                    <p>
                      <b>Time:</b>{" "}
                      {appt.time}
                    </p>

                    <p className="md:col-span-2">
                      <b>Reason:</b>{" "}
                      {appt.reason}
                    </p>

                  </div>

                  <div className="flex justify-between items-center mt-4">

                    <span
                      className={`px-4 py-1 rounded-full text-sm ${
                        appt.status ===
                        "pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : appt.status ===
                            "confirmed"
                          ? "bg-green-100 text-green-700"
                          : appt.status ===
                            "completed"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {appt.status}
                    </span>

                    {appt.status ===
                      "pending" && (
                      <button
                        onClick={() =>
                          handleCancel(
                            appt._id
                          )
                        }
                        className="bg-red-500 text-white px-4 py-2 rounded-lg"
                      >
                        Cancel
                      </button>
                    )}

                  </div>

                </div>
              ))}

            </div>
          )}

        </div>
      )}

    </div>
  );
};

export default Dashboard;