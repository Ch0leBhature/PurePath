import axios from "axios";  



export const getSuggestions = async (query) => {
  try {
    const res = await axios.get(
      "https://nominatim.openstreetmap.org/search",
      {
        params: {
          q: query,
          format: "json",
          limit: 5,
        },
      },
    );
    return (Array.isArray(res.data) ? res.data : []).map((item) => ({
      properties: { label: item.display_name },
      geometry: { coordinates: [parseFloat(item.lon), parseFloat(item.lat)] },
    }));
  } catch (err) {
    return [];
  }
};
