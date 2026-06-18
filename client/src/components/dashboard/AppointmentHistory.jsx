import React from "react";

const AppointmentHistory = ({ appointments = [], handleCancel }) => {
  return (
    <div className="bg-white rounded-2xl shadow mt-8 p-4 md:p-6 w-full">
      
      <h2 className="text-xl md:text-2xl font-bold mb-6">
        Appointment History
      </h2>

      {appointments.length === 0 ? (
        <div className="text-center py-10">
          <h3 className="text-lg md:text-xl font-semibold">
            No Appointments Yet
          </h3>

          <p className="text-gray-500 mt-2">
            Book your first appointment.
          </p>
        </div>
      ) : (
        <div className="space-y-4">

          {appointments.map((appointment) => (
            <div
              key={appointment._id}
              className="border rounded-xl p-4 shadow-sm hover:shadow-md transition w-full"
            >

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm md:text-base">

                <div>
                  <span className="font-semibold">Doctor:</span>{" "}
                  {appointment.doctorId?.name || "N/A"}
                </div>

                <div>
                  <span className="font-semibold">Date:</span>{" "}
                  {appointment.date}
                </div>

                <div>
                  <span className="font-semibold">Time:</span>{" "}
                  {appointment.time}
                </div>

                <div>
                  <span className="font-semibold">Reason:</span>{" "}
                  {appointment.reason}
                </div>

              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mt-4">

                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium w-fit ${
                    appointment.status === "pending"
                      ? "bg-yellow-100 text-yellow-700"
                      : appointment.status === "confirmed"
                      ? "bg-green-100 text-green-700"
                      : appointment.status === "rejected"
                      ? "bg-red-100 text-red-700"
                      : "bg-blue-100 text-blue-700"
                  }`}
                >
                  {appointment.status}
                </span>

                {appointment.status === "pending" ? (
                  <button
                    onClick={() => handleCancel(appointment._id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg w-full sm:w-auto"
                  >
                    Cancel Appointment
                  </button>
                ) : (
                  <span className="text-gray-400 text-sm">
                    No Action Available
                  </span>
                )}

              </div>

            </div>
          ))}

        </div>
      )}

    </div>
  );
};

export default AppointmentHistory;