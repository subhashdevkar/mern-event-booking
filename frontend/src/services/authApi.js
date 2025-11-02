import axiosInstance from "./apiClient";

export const register = async (formData) => {
  const { data } = await axiosInstance.post("/auth/register", formData);
  return data;
};

export const login = async (formData) => {
  const { data } = await axiosInstance.post("/auth/login", formData);
  return data;
};
