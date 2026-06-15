const GOOGLE_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || "";

export const getMap = async (search: string) => {
  try {
    const direccion = formatDirection(search);
    console.log("Formatted direction:", direccion);

    const res = await fetch(
      `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
        direccion
      )}&key=${GOOGLE_API_KEY}&language=es&region=ar`
    );

    const data = await res.json();

    if (data.status === "OK" && data.results.length > 0) {
      const result = data.results[0];
      const lat = result.geometry.location.lat;
      const lon = result.geometry.location.lng;

      // Extraer el barrio (sublocality o neighborhood) de los address_components
      const barrioComponent = result.address_components.find(
        (comp: any) =>
          comp.types.includes("sublocality") ||
          comp.types.includes("sublocality_level_1") ||
          comp.types.includes("neighborhood")
      );

      return {
        lat,
        lon,
        displayName: result.formatted_address,
        barrio: barrioComponent?.long_name || "Desconocido",
      };
    } else {
      throw new Error("Location not found");
    }
  } catch (error) {
    throw new Error(
      `Error fetching map data: ${
        error instanceof Error ? error.message : "Unknown error"
      }`
    );
  }
};

const formatDirection = (direction: string) => {
  return direction.replace(/\s+y\s+/i, " & ") + ", CABA, Buenos Aires, Argentina";
};
