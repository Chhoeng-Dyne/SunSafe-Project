import axios from "axios";

const API_KEY = "openuv-3ymsermojijgrt-io";
const API_URL = "https://api.openuv.io/api/v1";

export const getUV = async (lat, lng) => {
  try {
    const res = await axios.get(`${API_URL}/uv?lat=${lat}&lng=${lng}`, {
      headers: {
        "x-access-token": API_KEY,
      },
    });
    return res.data.result;
  } catch (error) {
    console.log("API Error: ", error.message);
    throw error;
  }
};
