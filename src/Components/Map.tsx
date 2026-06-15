import {
  GoogleMap,
  MarkerF,
  CircleF,
  InfoWindowF,
} from "@react-google-maps/api";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useAppContext } from "../context/context";
import { useGoogleMaps } from "../context/GoogleMapsProvider";

// 🎨 Paleta fija de colores fuertes
const PALETTE = [
  "#2563EB",
  "#16A34A",
  "#DC2626",
  "#D97706",
  "#7C3AED",
  "#E11D48",
  "#0D9488",
  "#CA8A04",
];

const containerStyle = { width: "100%", height: "100%" };

export const Map = () => {
  const { positionMap, lugares } = useAppContext();
  const [showRadios, setShowRadios] = useState(true);
  const [activeMarker, setActiveMarker] = useState<number | null>(null);
  const mapRef = useRef<google.maps.Map | null>(null);

  const center = useMemo(
    () => ({ lat: positionMap.lat, lng: positionMap.lon }),
    [positionMap.lat, positionMap.lon]
  );

  const DEFAULT_RADIO = 500;

  const { isLoaded } = useGoogleMaps();

  // 🎨 Asignar colores según la cantidad de lugares
  const colors = useMemo(() => {
    return lugares.map((_: any, idx: number) => PALETTE[idx % PALETTE.length]);
  }, [lugares]);

  // 📍 Fit bounds cuando cambian los lugares
  const onLoad = useCallback((map: google.maps.Map) => {
    mapRef.current = map;
  }, []);

  useEffect(() => {
    if (!mapRef.current || !lugares?.length) return;
    const bounds = new google.maps.LatLngBounds();
    lugares.forEach((lugar: any) => {
      bounds.extend({ lat: lugar.coordenadas.lat, lng: lugar.coordenadas.lon });
    });
    mapRef.current.fitBounds(bounds, 40);
  }, [lugares]);

  if (!isLoaded) {
    return (
      <div className="w-full h-full flex items-center justify-center text-gray-500">
        Cargando mapa…
      </div>
    );
  }

  return (
    <div className="w-full h-full relative">
      {/* Toggle radios */}
      <button
        onClick={() => setShowRadios(!showRadios)}
        className="absolute top-2 right-2 z-[1000] bg-white border px-3 py-1 rounded shadow hover:bg-gray-100"
      >
        {showRadios ? "Ocultar radios" : "Mostrar radios"}
      </button>

      <GoogleMap
        mapContainerStyle={containerStyle}
        center={center}
        zoom={15}
        onLoad={onLoad}
        options={{ scrollwheel: true }}
      >
        {lugares.map((lugar: any, idx: number) => {
          const pos = {
            lat: lugar.coordenadas.lat,
            lng: lugar.coordenadas.lon,
          };
          const radio = lugar.radioMetros ?? DEFAULT_RADIO;
          const color = colors[idx];

          return (
            <div key={lugar.nombre}>
              {/* Círculo de radio */}
              {showRadios && (
                <CircleF
                  center={pos}
                  radius={radio}
                  options={{
                    strokeColor: color,
                    strokeOpacity: 0.9,
                    strokeWeight: 2,
                    fillColor: color,
                    fillOpacity: 0.2,
                  }}
                />
              )}

              {/* Marker */}
              <MarkerF
                position={pos}
                label={{
                  text: lugar.nombre,
                  color: "#1f2937",
                  fontSize: "11px",
                  fontWeight: "600",
                  className: "map-marker-label",
                }}
                icon={{
                  path: google.maps.SymbolPath.CIRCLE,
                  fillColor: color,
                  fillOpacity: 1,
                  strokeColor: "#ffffff",
                  strokeWeight: 2,
                  scale: 8,
                }}
                onClick={() => setActiveMarker(idx)}
              />

              {/* InfoWindow (reemplaza Popup de Leaflet) */}
              {activeMarker === idx && (
                <InfoWindowF
                  position={pos}
                  onCloseClick={() => setActiveMarker(null)}
                >
                  <div>
                    <strong>{lugar.nombre}</strong>
                    <br />
                    {lugar.detalle}
                  </div>
                </InfoWindowF>
              )}
            </div>
          );
        })}
      </GoogleMap>
    </div>
  );
};
