import axios from "axios";

axios.defaults.baseURL = "https://api.unsplash.com";
const client_id = import.meta.env.VITE_UNSPLASH_KEY;
axios.defaults.headers.common["Authorization"] = `Client-ID ${client_id}`;

const getFotos = async (query, page) => {
  const params = {
    query,
    page,
    per_page: 12,
    orientation: "portrait",
  };
  const fetch = await axios("/search/photos", { params });
  return [fetch.data.results, fetch.data.total_pages];
};

export default getFotos;
