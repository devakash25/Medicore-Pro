import API_URL from "../config/api";

export const getAnalytics = async (token) => {
  const res = await fetch(
    `${API_URL}/admin/analytics`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return await res.json();
};