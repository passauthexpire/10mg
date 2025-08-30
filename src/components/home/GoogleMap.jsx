import React, { useState } from "react";
import { GoogleMap, Marker, useJsApiLoader } from "@react-google-maps/api";
import { locations } from "@/db/index";

// Google Maps API key
// const API_KEY = import.meta.env.VITE_GOOGLE_MAP_API_KEY;
const API_KEY = "AIzaSyDKRnDas1ipEazEtY0xRL0wTKxWDJ5A0pc";

const containerStyle = {
  height: "100%",
  borderRadius: "20px",
  background: "transparent",
};

const defaultCenter = {
  lat: 6.561574,
  lng: 3.3686442, // Coordinates for Lagos
};

function LocationMarker() {
  // Load Google Maps API
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: API_KEY,
  });

  // Default location set to Lagos
  const [currentLocation, setCurrentLocation] = useState(defaultCenter);

  // Function to update the marker's location
  const handleLocationChange = (coords) => {
    setCurrentLocation({ lat: coords[0], lng: coords[1] });
  };

  if (!isLoaded) {
    return <div>Loading...</div>;
  }

  return (
    <div className="w-full h-full">
      {/* Google Map displaying the marker */}
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={currentLocation}
        zoom={12}
      >
        {/* Marker at the current location */}
        <Marker
          position={currentLocation}
          animation={window.google.maps.Animation.BOUNCE}
        />
      </GoogleMap>

      {/* Buttons to change the marker location */}
      <div className="grid grid-cols-3 md:grid-cols-5 gap-2 mt-4">
        {locations.map((location, index) => (
          <button
            key={index}
            onClick={() => handleLocationChange(location.coords)}
            className=" py-[4px] px-3 font-medium text-base bg-[#FAFAFC] border border-[#E2E8F0] hover:border-black lg:text-sm text-center rounded-full text-black "
          >
            {location.name}
          </button>
        ))}
      </div>
    </div>
  );
}

export default LocationMarker;
