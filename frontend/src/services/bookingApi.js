import axiosInstance from "./apiClient";

export const createBooking = async (bookingData) => {
  try {
    const response = await axiosInstance.post("/bookings/create", bookingData);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Something went wrong" };
  }
};

export const getUserBookings = async () => {
  try {
    const response = await axiosInstance.get("/bookings/user");
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Something went wrong" };
  }
};
