import {
  GoogleMap,
  MarkerF,
  InfoWindowF,
} from "@react-google-maps/api";
import { useMemo, useState } from "react";
import { useGoogleMaps } from "../context/GoogleMapsProvider";

type Props = {
  lat?: number;
  lon?: number;
  zoom?: number;
  title?: string;
  className?: string;
};

export default function StreetAreaMap({
  lat,
  lon,
  zoom = 15,
  title = "Ubicación",
  className = "w-full h-[420px]",
}: Props) {
  const hasCenter = Number.isFinite(lat) && Number.isFinite(lon);
  const center = useMemo(
    () =>
      hasCenter
        ? { lat: lat as number, lng: lon as number }
        : { lat: -34.6037, lng: -58.3816 },
    [hasCenter, lat, lon]
  );

  const [showInfo, setShowInfo] = useState(false);

  const { isLoaded } = useGoogleMaps();

  if (!isLoaded) {
    return (
      <div className={`${className} flex items-center justify-center text-gray-500`}>
        Cargando mapa…
      </div>
    );
  }

  return (
    <div className={className}>
      <GoogleMap
        mapContainerStyle={{ width: "100%", height: "100%" }}
        center={center}
        zoom={zoom}
        options={{ scrollwheel: true }}
      >
        {hasCenter && (
          <>
            <MarkerF
              position={center}
              onClick={() => setShowInfo(true)}
            />
            {showInfo && (
              <InfoWindowF
                position={center}
                onCloseClick={() => setShowInfo(false)}
              >
                <div>
                  <strong>{title}</strong>
                  <div>Lat: {center.lat.toFixed(5)}</div>
                  <div>Lon: {center.lng.toFixed(5)}</div>
                </div>
              </InfoWindowF>
            )}
          </>
        )}
      </GoogleMap>
    </div>
  );
}
