import API_URL from "../config/api";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import DoctorCard from "../components/doctors/DoctorCard";

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [filteredDoctors, setFilteredDoctors] =
    useState([]);
  const [searchTerm, setSearchTerm] =
    useState("");
  const [specialization, setSpecialization] =
    useState("All");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    fetchDoctors();
  }, []);

  useEffect(() => {
    filterDoctors();
  }, [searchTerm, specialization, doctors]);

  const fetchDoctors = async () => {
    try {
      setLoading(true);

      const res = await axios.get(`${API_URL}/doctors`);

      setDoctors(res.data);
      setFilteredDoctors(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const filterDoctors = () => {
    let filtered = doctors;

    if (searchTerm) {
      filtered = filtered.filter((doctor) =>
        doctor.name
          ?.toLowerCase()
          .includes(searchTerm.toLowerCase())
      );
    }

    if (specialization !== "All") {
      filtered = filtered.filter(
        (doctor) =>
          doctor.specialization === specialization
      );
    }

    setFilteredDoctors(filtered);
  };

  const handleBook = (doctor) => {
    localStorage.setItem(
      "selectedDoctor",
      JSON.stringify(doctor)
    );

    navigate("/appointments");
  };

  const specializations = [
    "All",
    ...new Set(
      doctors
        .map((doc) => doc.specialization)
        .filter(Boolean)
    ),
  ];

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4">

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center">

          <h1 className="text-5xl font-bold">
            Find Your Doctor
          </h1>

          <p className="text-gray-500 mt-4 text-lg">
            Connect with trusted healthcare
            specialists.
          </p>

        </div>

        {/* Search Section */}
        <div className="bg-white rounded-3xl shadow-lg p-6 mt-10">

          <div className="grid md:grid-cols-2 gap-4">

            <input
              type="text"
              placeholder="Search doctor name..."
              value={searchTerm}
              onChange={(e) =>
                setSearchTerm(e.target.value)
              }
              className="border p-3 rounded-xl"
            />

            <select
              value={specialization}
              onChange={(e) =>
                setSpecialization(e.target.value)
              }
              className="border p-3 rounded-xl"
            >
              {specializations.map((spec) => (
                <option key={spec}>
                  {spec}
                </option>
              ))}
            </select>

          </div>

        </div>

        {/* Loading */}
        {loading && (
          <div className="text-center py-20">

            <h2 className="text-2xl font-bold">
              Loading Doctors...
            </h2>

          </div>
        )}

        {/* Empty State */}
        {!loading &&
          filteredDoctors.length === 0 && (
            <div className="text-center py-20">

              <h2 className="text-3xl font-bold">
                No Doctors Found
              </h2>

              <p className="text-gray-500 mt-3">
                Try another search term.
              </p>

            </div>
          )}

        {/* Doctor Grid */}
        {!loading &&
          filteredDoctors.length > 0 && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-10">

              {filteredDoctors.map((doctor) => (
                <DoctorCard
                  key={doctor._id}
                  doctor={doctor}
                  onBook={handleBook}
                />
              ))}

            </div>
          )}

      </div>

    </div>
  );
};

export default Doctors;