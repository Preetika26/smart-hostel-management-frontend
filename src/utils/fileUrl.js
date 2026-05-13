const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

export const resolveFileUrl = (rawUrl) => {
  if (!rawUrl) return "";

  if (/^https?:\/\//i.test(rawUrl)) {
    return rawUrl;
  }

  const normalized = String(rawUrl).replace(/\\/g, "/").replace(/^\/+/, "");
  return `${API_BASE_URL}/${normalized}`;
};

export { API_BASE_URL };
