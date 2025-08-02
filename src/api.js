import axios from "axios";

//const API_URL = "https://ytb-back-oe76.onrender.com";
const API_URL = "http://localhost:3000";

export const getVideoInfo = async (url) => {
  const res = await axios.get(`${API_URL}/info`, { params: { url } });
  return res.data;
};

export const downloadVideo = (url, itag) => {
  window.location.href = `${API_URL}/download?url=${encodeURIComponent(url)}&itag=${itag}`;
};
