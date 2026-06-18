import API_URL from "../config/api";

export const getDoctors = async () => {
  const res = await fetch(`${API_URL}/doctors`);

  if (!res.ok) {
    throw new Error("Failed to fetch doctors");
  }

  return await res.json();
};