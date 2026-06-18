export const getDoctors = async () => {
  const res = await fetch("http://localhost:5000/api/doctors");

  if (!res.ok) {
    throw new Error("Failed to fetch doctors");
  }

  return await res.json();
};