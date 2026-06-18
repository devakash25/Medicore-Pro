export const bookAppointment = async (data, token) => {
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const res = await fetch(
    "http://localhost:5000/api/appointments/book",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        userId: user._id,
        doctorId: data.doctorId,
        date: data.date,
        time: data.time,
        reason: data.reason,
      }),
    }
  );

  const result = await res.json();

  if (!res.ok) {
    throw new Error(
      result.message || "Booking failed"
    );
  }

  return result;
};

export const cancelAppointment = async (
  id,
  token
) => {
  const res = await fetch(
    `http://localhost:5000/api/appointments/${id}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message);
  }

  return data;
};
export const rescheduleAppointment =
  async (
    id,
    date,
    time,
    token
  ) => {
    const res = await fetch(
      `http://localhost:5000/api/appointments/reschedule/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type":
            "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          date,
          time,
        }),
      }
    );

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message);
    }

    return data;
  };