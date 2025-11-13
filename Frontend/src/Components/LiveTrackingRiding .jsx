import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  useMap,
  Circle,
  Popup,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-routing-machine";
import "leaflet-routing-machine/dist/leaflet-routing-machine.css";
import { MapPin, Navigation, Clock, AlertCircle, Zap } from "lucide-react";

// Fix Leaflet's default icon paths
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

// Custom icons with better styling
const createCustomIcon = (color, size = [25, 41]) => {
  return new L.Icon({
    iconUrl: `https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-${color}.png`,
    shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
    iconSize: size,
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
  });
};

const captainIcon = createCustomIcon("blue");
const pickupIcon = createCustomIcon("green");
const destinationIcon = createCustomIcon("red");

// Utility: Haversine formula with better precision
function getDistance(lat1, lng1, lat2, lng2) {
  const R = 6371e3; // Earth's radius in meters
  const φ1 = (lat1 * Math.PI) / 180;
  const φ2 = (lat2 * Math.PI) / 180;
  const Δφ = ((lat2 - lat1) * Math.PI) / 180;
  const Δλ = ((lng2 - lng1) * Math.PI) / 180;

  const a =
    Math.sin(Δφ / 2) ** 2 +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
}

// Format distance for display
function formatDistance(meters) {
  if (meters < 1000) {
    return `${Math.round(meters)}m`;
  }
  return `${(meters / 1000).toFixed(1)}km`;
}

// Auto-recenter the map with smooth animation
const Recenter = ({ position, shouldRecenter = true }) => {
  const map = useMap();
  const lastPosition = useRef(position);

  useEffect(() => {
    if (!shouldRecenter || !position) return;
    
    const prevPos = lastPosition.current;
    const distance = prevPos ? getDistance(
      prevPos.lat, prevPos.lng, 
      position.lat, position.lng
    ) : 0;

    // Only recenter if moved significantly (more than 10 meters)
    if (!prevPos || distance > 10) {
      map.flyTo(position, map.getZoom(), {
        animate: true,
        duration: 1.5
      });
    }

    lastPosition.current = position;
  }, [position, map, shouldRecenter]);

  return null;
};

// Enhanced routing control with better error handling
const Routing = ({ captainPos, pickup, destination, showPickup, onRouteFound }) => {
  const map = useMap();
  const routeRef = useRef(null);

  useEffect(() => {
    if (!captainPos || (!pickup && !destination)) return;

    // Clean up previous route
    if (routeRef.current) {
      map.removeControl(routeRef.current);
    }

    const waypoints = [L.latLng(captainPos.lat, captainPos.lng)];

    if (showPickup && pickup) {
      waypoints.push(L.latLng(pickup.lat, pickup.lng));
    }

    if (destination) {
      waypoints.push(L.latLng(destination.lat, destination.lng));
    }

    if (waypoints.length > 1) {
      try {
        routeRef.current = L.Routing.control({
          waypoints,
          routeWhileDragging: false,
          showAlternatives: false,
          addWaypoints: false,
          draggableWaypoints: false,
          fitSelectedRoutes: false, // We'll handle centering manually
          lineOptions: {
            styles: [{ 
              color: "#3b82f6", 
              weight: 4, 
              opacity: 0.8,
              lineCap: "round",
              lineJoin: "round"
            }],
          },
          createMarker: () => null,
          show: false, // Hide the instruction panel
        }).on('routesfound', (e) => {
          const route = e.routes[0];
          if (onRouteFound) {
            onRouteFound({
              distance: route.summary.totalDistance,
              time: route.summary.totalTime
            });
          }
        }).addTo(map);
      } catch (error) {
        console.error('Error creating route:', error);
      }
    }

    return () => {
      if (routeRef.current) {
        try {
          map.removeControl(routeRef.current);
        } catch (error) {
          console.error('Error removing route:', error);
        }
      }
    };
  }, [map, captainPos, pickup, destination, showPickup, onRouteFound]);

  return null;
};

// Status indicator component
const StatusIndicator = ({ status, className = "" }) => {
  const statusConfig = {
    tracking: { icon: Navigation, color: "text-blue-500", bg: "bg-blue-50", text: "Live Tracking" },
    pickup: { icon: MapPin, color: "text-green-500", bg: "bg-green-50", text: "Heading to Pickup" },
    riding: { icon: Zap, color: "text-purple-500", bg: "bg-purple-50", text: "En Route" },
    error: { icon: AlertCircle, color: "text-red-500", bg: "bg-red-50", text: "Connection Error" }
  };

  const config = statusConfig[status] || statusConfig.tracking;
  const Icon = config.icon;

  return (
    <div className={`flex items-center gap-2 px-3 py-2 ${config.bg} rounded-lg ${className}`}>
      <Icon className={`w-4 h-4 ${config.color}`} />
      <span className={`text-sm font-medium ${config.color}`}>{config.text}</span>
    </div>
  );
};

// Trip info component
const TripInfo = ({ routeInfo, distanceToPickup, distanceToDestination, showPickup }) => {
  return (
    <div className="absolute -bottom-1 left-4 right-4 z-[1000] pointer-events-none">
      <div className="bg-white/95 backdrop-blur-sm rounded-md p-4 pointer-events-auto">
        <div className="flex items-center justify-between mb-3">
          <StatusIndicator status={showPickup ? "pickup" : "riding"} />
          <div className="flex items-center gap-1 text-gray-600">
            <Clock className="w-4 h-4" />
            <span className="text-sm">Live</span>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4 text-sm">
          {showPickup && distanceToPickup !== null && (
            <div>
              <p className="text-gray-500">To Pickup</p>
              <p className="font-semibold text-green-600">{formatDistance(distanceToPickup)}</p>
            </div>
          )}
          
          {distanceToDestination !== null && (
            <div>
              <p className="text-gray-500">To Destination</p>
              <p className="font-semibold text-red-600">{formatDistance(distanceToDestination)}</p>
            </div>
          )}
          
          {routeInfo && (
            <>
              <div>
                <p className="text-gray-500">Route Distance</p>
                <p className="font-semibold">{formatDistance(routeInfo.distance)}</p>
              </div>
              <div>
                <p className="text-gray-500">Est. Time</p>
                <p className="font-semibold">{Math.round(routeInfo.time / 60)} min</p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

const LiveTrackingRiding = ({ 
  captainLat, 
  captainLng, 
  pickup, 
  destination,
  autoRecenter = true,
  updateInterval = 5000,
  proximityThreshold = 30
}) => {
  const [captainPos, setCaptainPos] = useState(
    captainLat && captainLng ? { lat: captainLat, lng: captainLng } : null
  );
  const [showPickup, setShowPickup] = useState(true);
  const [error, setError] = useState(null);
  const [isTracking, setIsTracking] = useState(false);
  const [routeInfo, setRouteInfo] = useState(null);
  const [distanceToPickup, setDistanceToPickup] = useState(null);
  const [distanceToDestination, setDistanceToDestination] = useState(null);
  const [locationAccuracy, setLocationAccuracy] = useState(null);
  const watchId = useRef(null);

  // Calculate distances
  const updateDistances = useCallback((currentPos) => {
    if (pickup && showPickup) {
      const dist = getDistance(currentPos.lat, currentPos.lng, pickup.lat, pickup.lng);
      setDistanceToPickup(dist);
      
      if (dist < proximityThreshold) {
        setShowPickup(false);
      }
    }

    if (destination) {
      const dist = getDistance(currentPos.lat, currentPos.lng, destination.lat, destination.lng);
      setDistanceToDestination(dist);
    }
  }, [pickup, destination, showPickup, proximityThreshold]);

  // Enhanced position tracking with better error handling
  const startTracking = useCallback(() => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser");
      return;
    }

    setIsTracking(true);
    setError(null);

    const options = {
      enableHighAccuracy: true,
      timeout: 30000,
      maximumAge: 5000,
    };

    const handleSuccess = (position) => {
      const { latitude, longitude, accuracy } = position.coords;
      const newPos = { lat: latitude, lng: longitude };
      
      setCaptainPos(newPos);
      setLocationAccuracy(accuracy);
      updateDistances(newPos);
      setError(null);
    };

    const handleError = (err) => {
      console.error('Geolocation error:', err);
      let errorMessage = "Unable to get your location";
      
      switch (err.code) {
        case err.PERMISSION_DENIED:
          errorMessage = "Location access denied. Please enable location permissions.";
          break;
        case err.POSITION_UNAVAILABLE:
          errorMessage = "Location information unavailable.";
          break;
        case err.TIMEOUT:
          errorMessage = "Location request timed out.";
          break;
        default:
          errorMessage = `Location error: ${err.message}`;
      }
      
      setError(errorMessage);
      
      // Fallback to provided coordinates
      if (captainLat && captainLng) {
        setCaptainPos({ lat: captainLat, lng: captainLng });
      }
    };

    // Use watchPosition for continuous tracking
    watchId.current = navigator.geolocation.watchPosition(
      handleSuccess,
      handleError,
      options
    );
  }, [captainLat, captainLng, updateDistances]);

  const stopTracking = useCallback(() => {
    if (watchId.current) {
      navigator.geolocation.clearWatch(watchId.current);
      watchId.current = null;
    }
    setIsTracking(false);
  }, []);

  useEffect(() => {
    startTracking();
    return () => stopTracking();
  }, [startTracking, stopTracking]);

  // Handle route information
  const handleRouteFound = useCallback((route) => {
    setRouteInfo(route);
  }, []);

  if (!captainPos) {
    return (
      <div className="flex items-center justify-center w-full h-full min-h-[300px] bg-gray-50 rounded-lg">
        <div className="text-center">
          <Navigation className="w-8 h-8 text-blue-500 mx-auto mb-2 animate-pulse" />
          <p className="text-gray-600">Getting your location...</p>
          {error && (
            <p className="text-red-500 text-sm mt-2 max-w-xs">{error}</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full z-0 h-full">
      <TripInfo
        routeInfo={routeInfo}
        distanceToPickup={distanceToPickup}
        distanceToDestination={distanceToDestination}
        showPickup={showPickup}
      />

      {error && (
        <div className="absolute bottom-4 left-4 right-4 z-[1000]">
          <div className="bg-red-50 border border-red-200 text-red-800 p-3 rounded-lg flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span className="text-sm">{error}</span>
          </div>
        </div>
      )}

      <MapContainer
        center={captainPos}
        zoom={16}
        style={{
          width: "100%",
          height: "100%",
          minHeight: "400px",
          borderRadius: "0.5rem",
        }}
        zoomControl={true}
        attributionControl={false}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />

        <Recenter position={captainPos} shouldRecenter={autoRecenter} />

        <Routing
          captainPos={captainPos}
          pickup={pickup}
          destination={destination}
          showPickup={showPickup}
          onRouteFound={handleRouteFound}
        />

        {/* Captain marker with accuracy circle */}
        <Marker position={captainPos} icon={captainIcon}>
          <Popup>
            <div className="text-sm">
              <p className="font-semibold">Your Location</p>
              <p>Lat: {captainPos.lat.toFixed(6)}</p>
              <p>Lng: {captainPos.lng.toFixed(6)}</p>
              {locationAccuracy && (
                <p>Accuracy: ±{Math.round(locationAccuracy)}m</p>
              )}
            </div>
          </Popup>
        </Marker>

        {/* Accuracy circle */}
        {locationAccuracy && locationAccuracy > 0 && (
          <Circle
            center={captainPos}
            radius={locationAccuracy}
            pathOptions={{
              color: "#3b82f6",
              weight: 1,
              opacity: 0.3,
              fillOpacity: 0.1,
            }}
          />
        )}

        {/* Pickup marker */}
        {showPickup && pickup && (
          <Marker position={pickup} icon={pickupIcon}>
            <Popup>
              <div className="text-sm">
                <p className="font-semibold">Pickup Location</p>
                {distanceToPickup && (
                  <p>{formatDistance(distanceToPickup)} away</p>
                )}
              </div>
            </Popup>
          </Marker>
        )}

        {/* Destination marker */}
        {destination && (
          <Marker position={destination} icon={destinationIcon}>
            <Popup>
              <div className="text-sm">
                <p className="font-semibold">Destination</p>
                {distanceToDestination && (
                  <p>{formatDistance(distanceToDestination)} away</p>
                )}
              </div>
            </Popup>
          </Marker>
        )}
      </MapContainer>
    </div>
  );
};

export default LiveTrackingRiding;