import { useEffect, useState } from "react";
import API_URL from "../../config/api";

const AdminDashboard = () => {
  const [analytics, setAnalytics] = useState({});
  const [users, setUsers] = useState([]);
  const [doctors, setDoctors] = useState([]);

  const [doctorData, setDoctorData] = useState({
    name: "",
    email: "",
    specialization: "",
  });

  const token = localStorage.getItem("token");

  const fetchData = async () => {
    try {
      const [aRes, uRes, dRes] = await Promise.all([
        fetch(`${API_URL}/admin/analytics`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }),
        fetch(`${API_URL}/admin/users`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }),
        fetch(`${API_URL}/doctors`),
      ]);

      const analyticsData = await aRes.json();
      const usersData = await uRes.json();
      const doctorsData = await dRes.json();

      setAnalytics(analyticsData);
      setUsers(usersData);
      setDoctors(doctorsData);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const addDoctor = async (e) => {
    e.preventDefault();

    try {
      await fetch(
        `${API_URL}/admin/add-doctor`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(doctorData),
        }
      );

      setDoctorData({
        name: "",
        email: "",
        specialization: "",
      });

      fetchData();
    } catch (err) {
      console.log(err);
    }
  };

  const deleteDoctor = async (id) => {
    try {
      await fetch(
        `${API_URL}/admin/delete-doctor/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchData();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6">

      {/* HEADER */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 text-white shadow-lg mb-8">

        <h1 className="text-4xl font-bold">
          Admin Dashboard
        </h1>

        <p className="mt-2 text-blue-100">
          Manage doctors, users and appointments
        </p>

      </div>

      {/* ANALYTICS */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">

        <div className="bg-white rounded-2xl p-6 shadow">
          <p className="text-gray-500">
            Total Users
          </p>

          <h2 className="text-4xl font-bold text-blue-600 mt-2">
            {analytics.totalUsers || 0}
          </h2>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow">
          <p className="text-gray-500">
            Total Doctors
          </p>

          <h2 className="text-4xl font-bold text-green-600 mt-2">
            {analytics.totalDoctors || 0}
          </h2>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow">
          <p className="text-gray-500">
            Appointments
          </p>

          <h2 className="text-4xl font-bold text-purple-600 mt-2">
            {analytics.totalAppointments || 0}
          </h2>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow">
          <p className="text-gray-500">
            Active Doctors
          </p>

          <h2 className="text-4xl font-bold text-orange-500 mt-2">
            {doctors.length}
          </h2>
        </div>

      </div>

      {/* ADD DOCTOR */}
      <div className="bg-white rounded-3xl shadow p-6 mb-8">

        <h2 className="text-2xl font-bold mb-6">
          Add New Doctor
        </h2>

        <form
          onSubmit={addDoctor}
          className="grid md:grid-cols-4 gap-4"
        >
          <input
            type="text"
            placeholder="Doctor Name"
            className="border p-3 rounded-xl"
            value={doctorData.name}
            onChange={(e) =>
              setDoctorData({
                ...doctorData,
                name: e.target.value,
              })
            }
          />

          <input
            type="email"
            placeholder="Doctor Email"
            className="border p-3 rounded-xl"
            value={doctorData.email}
            onChange={(e) =>
              setDoctorData({
                ...doctorData,
                email: e.target.value,
              })
            }
          />

          <input
            type="text"
            placeholder="Specialization"
            className="border p-3 rounded-xl"
            value={doctorData.specialization}
            onChange={(e) =>
              setDoctorData({
                ...doctorData,
                specialization: e.target.value,
              })
            }
          />

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl"
          >
            Add Doctor
          </button>
        </form>

      </div>

      {/* DOCTOR MANAGEMENT */}
      <div className="bg-white rounded-3xl shadow p-6 mb-8 overflow-x-auto">

        <h2 className="text-2xl font-bold mb-6">
          Doctor Management
        </h2>

        <table className="w-full">

          <thead>
            <tr className="border-b">
              <th className="text-left p-3">
                Name
              </th>

              <th className="text-left p-3">
                Email
              </th>

              <th className="text-left p-3">
                Specialization
              </th>

              <th className="text-left p-3">
                Action
              </th>
            </tr>
          </thead>

          <tbody>

            {doctors.map((doctor) => (
              <tr
                key={doctor._id}
                className="border-b hover:bg-slate-50"
              >
                <td className="p-3">
                  {doctor.name}
                </td>

                <td className="p-3">
                  {doctor.email}
                </td>

                <td className="p-3">
                  {doctor.specialization}
                </td>

                <td className="p-3">
                  <button
                    onClick={() =>
                      deleteDoctor(doctor._id)
                    }
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

          </tbody>

        </table>

      </div>

      {/* USERS */}
      <div className="bg-white rounded-3xl shadow p-6">

        <h2 className="text-2xl font-bold mb-6">
          Registered Users
        </h2>

        <div className="space-y-3">

          {users.map((user) => (
            <div
              key={user._id}
              className="flex justify-between items-center border rounded-xl p-4 hover:bg-slate-50"
            >
              <div>
                <h3 className="font-semibold">
                  {user.name}
                </h3>

                <p className="text-gray-500 text-sm">
                  {user.email}
                </p>
              </div>

              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                {user.role}
              </span>
            </div>
          ))}

        </div>

      </div>

    </div>
  );
};

export default AdminDashboard;