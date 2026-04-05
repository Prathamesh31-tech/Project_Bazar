export const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const fetchJson = async (path, options = {}) => {
  const { headers: customHeaders = {}, ...restOptions } = options;

  const response = await fetch(`${API_BASE}${path}`, {
    ...restOptions,
    cache: "no-store",
    headers: {
      "Content-Type": "application/json",
      ...customHeaders
    }
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong.");
  }

  return data;
};
