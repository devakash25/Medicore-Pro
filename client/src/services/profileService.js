export const getProfile = async (token) => {
  const res = await fetch(
    "http://localhost:5000/api/users/profile",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return await res.json();
};