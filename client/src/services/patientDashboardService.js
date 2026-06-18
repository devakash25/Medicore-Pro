import API_URL from "../config/api";

const BASE_URL = API_URL;

export const getUserAppointments = async (token) => {
  const res = await fetch(`${BASE_URL}/appointments/user`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  const data = await res.json();

  console.log("SERVICE RESPONSE:", data);

  if (!res.ok) {
    throw new Error(
      data.message || "Failed to fetch appointments"
    );
  }

  return Array.isArray(data)
    ? data
    : data.appointments || [];
};

export const cancelAppointment = async (
  appointmentId,
  token
) => {
  const res = await fetch(
    `${BASE_URL}/appointments/${appointmentId}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const data = await res.json();

  if (!res.ok) {
    throw new Error(
      data.message || "Failed to cancel appointment"
    );
  }

  return data;
};