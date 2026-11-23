const configuredUrl =
    import.meta.env.VITE_API_BASE_URL?.trim() ||
    (import.meta.env.DEV
        ? "http://localhost:3000"
        : "https://master-project-be.onrender.com");

export const API_BASE_URL =
    configuredUrl.replace(/\/+$/, "");
