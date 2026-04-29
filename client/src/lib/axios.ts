import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

axiosInstance.interceptors.request.use((config) => {
  const access = localStorage.getItem("access");

  if (access) {
    config.headers.Authorization = `Bearer ${access}`;
  }

  return config;
});

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response?.status === 401 && !originalRequest.retry) {
      const refresh = localStorage.getItem("refresh");

      const res = await axios.post(
        "http://127.0.0.1:8000/users/refresh/token/",
        { refresh },
      );

      const newAccess = res.data.access;
      localStorage.setItem("access", newAccess);

      error.config.headers.Authorization = `Bearer ${newAccess}`;

      return axiosInstance(error.config);
    }
    return Promise.reject(error);
  },
);

export default axiosInstance;
