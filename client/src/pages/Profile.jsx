import { useEffect, useState } from "react";
import { getProfile } from "../services/profileService";

const Profile = () => {
  const [profile, setProfile] = useState(null);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await getProfile(token);

        console.log("PROFILE DATA:", data);

        setProfile(data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchProfile();
  }, [token]);

  if (!profile) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        Loading Profile...
      </div>
    );
  }

  const user = profile.user;

  return (
    <div className="min-h-screen bg-slate-100 p-6">

      <div className="max-w-5xl mx-auto">

        {/* Profile Header */}
        <div className="bg-white rounded-3xl shadow-lg p-8">

          <div className="flex flex-col md:flex-row items-center gap-6">

            <div className="w-28 h-28 rounded-full bg-blue-600 text-white flex items-center justify-center text-5xl font-bold">
              {user?.name?.charAt(0)}
            </div>

            <div>

              <h1 className="text-3xl font-bold">
                {user?.name}
              </h1>

              <p className="text-gray-500 mt-1">
                {user?.email}
              </p>

              <span className="inline-block mt-3 bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm">
                {user?.role}
              </span>

            </div>

          </div>

        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mt-8">

          <div className="bg-white p-6 rounded-2xl shadow">

            <h3 className="text-gray-500">
              Total Appointments
            </h3>

            <p className="text-4xl font-bold mt-2 text-blue-600">
              {profile.totalAppointments || 0}
            </p>

          </div>

          <div className="bg-white p-6 rounded-2xl shadow">

            <h3 className="text-gray-500">
              Upcoming
            </h3>

            <p className="text-4xl font-bold mt-2 text-green-600">
              {profile.upcomingAppointments || 0}
            </p>

          </div>

          <div className="bg-white p-6 rounded-2xl shadow">

            <h3 className="text-gray-500">
              Account Type
            </h3>

            <p className="text-2xl font-bold mt-2 capitalize">
              {user?.role}
            </p>

          </div>

        </div>

        {/* Account Information */}
        <div className="bg-white rounded-3xl shadow-lg p-8 mt-8">

          <h2 className="text-2xl font-bold mb-6">
            Account Information
          </h2>

          <div className="grid md:grid-cols-2 gap-6">

            <div>
              <p className="text-gray-500">
                Full Name
              </p>

              <p className="font-semibold">
                {user?.name}
              </p>
            </div>

            <div>
              <p className="text-gray-500">
                Email Address
              </p>

              <p className="font-semibold">
                {user?.email}
              </p>
            </div>

            <div>
              <p className="text-gray-500">
                Role
              </p>

              <p className="font-semibold capitalize">
                {user?.role}
              </p>
            </div>

            <div>
              <p className="text-gray-500">
                Status
              </p>

              <p className="font-semibold text-green-600">
                Active
              </p>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Profile;