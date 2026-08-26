import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import API_URL from "../../config/api";

const demoAccounts = [
  {
    role: "admin",
    label: "Admin",
    name: "Super Admin",
    email: "admin@medicare.com",
    password: "admin123",
    color: "bg-red-50 border-red-200 text-red-700",
    badge: "bg-red-100 text-red-700",
    btn: "bg-red-600 hover:bg-red-700",
  },
  {
    role: "doctor",
    label: "Doctor",
    name: "Dr. Demo User",
    email: "doctor@medicare.com",
    password: "doc123",
    specialization: "General Physician",
    color: "bg-emerald-50 border-emerald-200 text-emerald-700",
    badge: "bg-emerald-100 text-emerald-700",
    btn: "bg-emerald-600 hover:bg-emerald-700",
  },
  {
    role: "patient",
    label: "Patient",
    name: "Patient Demo",
    email: "patient@medicare.com",
    password: "patient123",
    color: "bg-blue-50 border-blue-200 text-blue-700",
    badge: "bg-blue-100 text-blue-700",
    btn: "bg-blue-600 hover:bg-blue-700",
  },
];

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await axios.post(
        `${API_URL}/auth/login`,
        form
      );

      localStorage.setItem("token", res.data.token);
      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      alert("Login Successful ✅");
      navigate("/");
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Login Failed ❌"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async (account) => {
    try {
      setLoading(true);
      setForm({ email: account.email, password: account.password });

      let res;
      try {
        res = await axios.post(`${API_URL}/auth/login`, {
          email: account.email,
          password: account.password,
        });
      } catch (loginErr) {
        if (loginErr.response?.data?.message === "User not found") {
          await axios.post(`${API_URL}/auth/register`, {
            name: account.name,
            email: account.email,
            password: account.password,
            role: account.role,
            specialization: account.specialization,
          });
          res = await axios.post(`${API_URL}/auth/login`, {
            email: account.email,
            password: account.password,
          });
        } else {
          throw loginErr;
        }
      }

      localStorage.setItem("token", res.data.token);
      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      alert(`Logged in as ${account.label} ✅`);
      navigate("/");
    } catch (err) {
      alert(
        err.response?.data?.message ||
          `${account.label} demo login failed ❌`
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 px-4 py-10">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-3xl font-bold text-center mb-2">
          Welcome Back
        </h2>

        <p className="text-gray-500 text-center mb-6">
          Login to your Medicare Pro account
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full p-3 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
            className="w-full p-3 border rounded-lg mb-6 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="text-center mt-6 text-gray-600">
          Don't have an account?{" "}
          <span
            className="text-blue-600 cursor-pointer font-medium"
            onClick={() => navigate("/register")}
          >
            Register
          </span>
        </p>
      </div>

      {/* Demo Login Section */}
      <div className="w-full max-w-md mt-6 space-y-3">
        <p className="text-center text-sm font-medium text-gray-500 mb-3">
          Quick Demo Access
        </p>
        {demoAccounts.map((account) => (
          <div
            key={account.role}
            className={`flex items-center justify-between p-4 rounded-xl border ${account.color}`}
          >
            <div className="flex items-center gap-3">
              <span
                className={`text-xs font-semibold px-2.5 py-1 rounded-full ${account.badge}`}
              >
                {account.label}
              </span>
              <div className="text-sm">
                <p className="font-medium">{account.email}</p>
                <p className="opacity-70 text-xs">{account.password}</p>
              </div>
            </div>
            <button
              onClick={() => handleDemoLogin(account)}
              disabled={loading}
              className={`text-white text-sm font-medium px-4 py-2 rounded-lg transition ${account.btn}`}
            >
              {loading ? "..." : "Login"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Login;