import api from "./api";

export const getCats = async () => {
  try {
    const response = await api.get("/images/search?limit=10");

    return response.data;
  } catch (error) {
    console.log(error);
    return [];
  }
};