import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

const Navbar = () => {
  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] =
    useState(false);

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");

    window.location.reload();
  };

  const dashboardRoute =
    user?.role === "admin"
      ? "/admin"
      : user?.role === "doctor"
      ? "/doctor"
      : "/dashboard";

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md border-b">

      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">

        {/* Logo */}

        <Link
          to="/"
          className="flex items-center gap-2"
        >
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold">
            M
          </div>

          <div>
            <h1 className="font-bold text-xl text-blue-700">
              Medicare Pro
            </h1>

            <p className="text-xs text-gray-500">
              Healthcare Platform
            </p>
          </div>
        </Link>

        {/* Desktop Menu */}

        <div className="hidden md:flex items-center gap-8">

          <Link
            to="/"
            className="hover:text-blue-600"
          >
            Home
          </Link>

          <Link
            to="/doctors"
            className="hover:text-blue-600"
          >
            Doctors
          </Link>

          <Link
            to="/appointments"
            className="hover:text-blue-600"
          >
            Appointments
          </Link>

          {user && (
            <Link
              to={dashboardRoute}
              className="hover:text-blue-600"
            >
              Dashboard
            </Link>
          )}
        </div>

        {/* Right Section */}

        <div className="hidden md:flex items-center gap-4">

          {!user ? (
            <>
              <Link to="/login">
                <button className="px-4 py-2 border rounded-lg hover:bg-gray-100">
                  Login
                </button>
              </Link>

              <Link to="/register">
                <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700">
                  Register
                </button>
              </Link>
            </>
          ) : (
            <>
              <div className="flex items-center gap-3 bg-slate-100 px-3 py-2 rounded-xl">

                <div className="w-9 h-9 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">

                  {user?.name?.charAt(0)}
                </div>

                <div>
                  <p className="font-semibold text-sm">
                    {user?.name}
                  </p>

                  <p className="text-xs text-gray-500 capitalize">
                    {user?.role}
                  </p>
                </div>

              </div>

              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
              >
                Logout
              </button>
            </>
          )}
        </div>

        {/* Mobile Toggle */}

        <button
          className="md:hidden text-2xl"
          onClick={() =>
            setMobileOpen(!mobileOpen)
          }
        >
          ☰
        </button>

      </div>

      {/* Mobile Menu */}

      {mobileOpen && (
        <div className="md:hidden bg-white border-t px-4 py-4 space-y-4">

          <Link
            to="/"
            className="block"
            onClick={() =>
              setMobileOpen(false)
            }
          >
            Home
          </Link>

          <Link
            to="/doctors"
            className="block"
            onClick={() =>
              setMobileOpen(false)
            }
          >
            Doctors
          </Link>

          <Link
            to="/appointments"
            className="block"
            onClick={() =>
              setMobileOpen(false)
            }
          >
            Appointments
          </Link>

          {user && (
            <>
              <Link
                to={dashboardRoute}
                className="block"
                onClick={() =>
                  setMobileOpen(false)
                }
              >
                Dashboard
              </Link>

              <Link
                to="/profile"
                className="block"
                onClick={() =>
                  setMobileOpen(false)
                }
              >
                Profile
              </Link>

              <button
                onClick={handleLogout}
                className="w-full bg-red-500 text-white py-2 rounded-lg"
              >
                Logout
              </button>
            </>
          )}

          {!user && (
            <>
              <Link to="/login">
                <button className="w-full border py-2 rounded-lg">
                  Login
                </button>
              </Link>

              <Link to="/register">
                <button className="w-full bg-blue-600 text-white py-2 rounded-lg">
                  Register
                </button>
              </Link>
            </>
          )}

        </div>
      )}
    </nav>
  );
};

export default Navbar;