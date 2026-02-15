const API_BASE_URL = "http://localhost:4000";

export const submitInquiry = async (data) => {
  const response = await fetch(`${API_BASE_URL}/api/inquiry`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return response.json();
};
