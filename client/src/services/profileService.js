import API_URL from "../config/api";

export const getProfile = async (token) => {
  const res = await fetch(
    `${API_URL}/users/profile`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return await res.json();
};