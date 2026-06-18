import React, { useEffect, useState } from "react";
import { getUserAppointments } from "../../services/patientDashboardService";

const PatientDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  // ===== FETCH DATA =====
 useEffect(() => {
  const fetchData = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      console.log("TOKEN:", token);

      const data = await getUserAppointments(token);

      console.log("PATIENT DATA:", data);

      if (Array.isArray(data)) {
        setAppointments(data);
      } else if (Array.isArray(data.appointments)) {
        setAppointments(data.appointments);
      } else {
        console.error("Unexpected response:", data);
        setAppointments([]);
      }

      setError("");
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  fetchData();
}, []);

  // ===== ANALYTICS =====
  const totalAppointments = appointments.length;

  const completed = appointments.filter(
    (a) => a.status === "completed"
  ).length;

  const confirmed = appointments.filter(
    (a) => a.status === "confirmed"
  ).length;

  const doctorsConsulted = new Set(
    appointments.map((a) => a.doctorId?._id)
  ).size;

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-6">

      {/* HEADER */}
      <h1 className="text-2xl font-bold mb-6">
        Patient Dashboard
      </h1>

      {/* ANALYTICS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">

        <div className="bg-white p-4 rounded-xl shadow">
          <p>Total Appointments</p>
          <h2 className="text-2xl font-bold">{totalAppointments}</h2>
        </div>

        <div className="bg-white p-4 rounded-xl shadow">
          <p>Completed</p>
          <h2 className="text-2xl font-bold">{completed}</h2>
        </div>

        <div className="bg-white p-4 rounded-xl shadow">
          <p>Confirmed</p>
          <h2 className="text-2xl font-bold">{confirmed}</h2>
        </div>

        <div className="bg-white p-4 rounded-xl shadow">
          <p>Doctors Consulted</p>
          <h2 className="text-2xl font-bold">{doctorsConsulted}</h2>
        </div>

      </div>

      {/* STATES */}
      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}


<div className="bg-green-100 p-3 rounded mb-4">
  Found Appointments: {appointments.length}
</div>
      {/* HISTORY */}
      <div className="space-y-4">
        {appointments.map((appt) => (
          <div
            key={appt._id}
            className="bg-white p-4 rounded-xl shadow"
          >

            <p>
              <b>Doctor:</b> {appt.doctorId?.name}
            </p>

            <p>
              <b>Specialization:</b>{" "}
              {appt.doctorId?.specialization}
            </p>

            <p>
              <b>Date:</b> {appt.date}
            </p>

            <p>
              <b>Time:</b> {appt.time}
            </p>

            <p>
              <b>Status:</b> {appt.status}
            </p>

          </div>
        ))}
      </div>

    </div>
  );
};

export default PatientDashboard;