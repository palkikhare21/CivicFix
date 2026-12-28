
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000/api";

// Reusable API request function
const apiRequest = async (endpoint, options = {}) => {
  const token = localStorage.getItem("access");

  const headers = {
    ...options.headers,
  };

  // Add JWT authentication when available
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  // Don't manually set Content-Type for FormData
  if (!(options.body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      data.detail ||
      JSON.stringify(data) ||
      "Something went wrong"
    );
  }

  return data;
};

export default apiRequest;
