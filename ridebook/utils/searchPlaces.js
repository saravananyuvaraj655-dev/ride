import axios from "axios";

export const searchPlaces = async (query) => {
  try {
    const res = await axios.get(
      `https://ride-2.onrender.com/api/search?q=${query}`
    );

    console.log("Search Results:", res.data);

    return res.data;
  } catch (err) {
    console.error("Search error:", err);
    return [];
  }
};