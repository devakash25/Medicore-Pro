const BASE_URL = "http://localhost:5000/api/appointments";

// GET doctor appointments
export const getDoctorAppointments = async (token) => {
  const res = await fetch(`${BASE_URL}/doctor`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(errorText || "Failed to fetch doctor appointments");
  }

  return await res.json();
};

// UPDATE appointment status
export const updateAppointmentStatus = async (id, status, token) => {
  const res = await fetch(`${BASE_URL}/status/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ status }),
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(errorText || "Failed to update appointment");
  }

  return await res.json();
};