import axios from "axios";

export const getCoordinates = async (place) => {
  try {
    const res = await axios.get(
      "https://nominatim.openstreetmap.org/search",
      {
        params: {
          q: place,
          format: "json",
          limit: 1,
        },
      }
    );

    if (res.data.length === 0) return null;

    return {
      lat: parseFloat(res.data[0].lat),
      lng: parseFloat(res.data[0].lon),
      display_name: res.data[0].display_name,
    };
  } catch (err) {
    console.error("Geocode error:", err);
    return null;
  }
};