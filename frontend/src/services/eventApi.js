import axiosInstance from "./apiClient";

export const getAllEvents = async () => {
  const { data } = await axiosInstance.get("/event");
  return data;
};
