export const getAnalytics = async (token) => {
  const res = await fetch(
    "http://localhost:5000/api/admin/analytics",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return await res.json();
};