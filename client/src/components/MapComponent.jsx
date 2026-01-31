import React, { useState, useEffect, useCallback } from "react";
import { MapContainer, TileLayer, Marker, useMap } from "react-leaflet";

// Helper to move map without resetting zoom
const ChangeView = ({ center }) => {
  const map = useMap();
  useEffect(() => {
    map.flyTo(center); // smooth pan, keeps zoom
  }, [center, map]);
  return null;
};

const MapComponent = ({ setAddress }) => {
  const [position, setPosition] = useState([28.6139, 77.209]); // default fallback

  // Fetch address (reverse geocoding)
  const fetchAddress = useCallback(
    async (lat, lng) => {
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`
        );
        const data = await res.json();
        setAddress(data.display_name || "");
      } catch (err) {
        console.log("Error fetching address:", err);
      }
    },
    [setAddress]
  );

  // On mount, get current location
  useEffect(() => {
    if (!navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setPosition([latitude, longitude]);
        fetchAddress(latitude, longitude);
      },
      () => {
        console.log("Location access denied. Using default location.");
      }
    );
  }, [fetchAddress]);

  // Handle marker drag
  const handleDragEnd = (e) => {
    const { lat, lng } = e.target.getLatLng();
    setPosition([lat, lng]);
    fetchAddress(lat, lng);
  };

  return (
    <MapContainer
      center={position}
      zoom={13}
      style={{ height: "100%", width: "100%" }}
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <ChangeView center={position} />

      <Marker
        draggable
        position={position}
        eventHandlers={{ dragend: handleDragEnd }}
      />
    </MapContainer>
  );
};

export default MapComponent;
