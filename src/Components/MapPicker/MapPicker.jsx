import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import { useState } from "react";

function LocationMarker({ setLocation }) {
  const [position, setPosition] = useState(null);

  useMapEvents({
    click(e) {
      setPosition(e.latlng);
      setLocation(e.latlng);
    },
  });

  return position ? <Marker position={position} /> : null;
}

export default function MapPicker({ onSelect }) {
  const [location, setLocation] = useState(null);

  return (
    <div>
      <MapContainer
        center={[30.0444, 31.2357]}
        zoom={13}
        className="h-[400px] w-full rounded"
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <LocationMarker setLocation={(loc) => {
          setLocation(loc);
          onSelect(loc);
        }} />
      </MapContainer>

      {location && (
        <div className="mt-4">
          <p>Latitude: {location.lat}</p>
          <p>Longitude: {location.lng}</p>
        </div>
      )}
    </div>
  );
}
