const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8001";

export async function predictPlacement(studentData: object) {
  const response = await fetch(`${API_URL}/predict`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(studentData),
  });

  if (!response.ok) {
    throw new Error("Prediction request failed");
  }

  return await response.json();
}