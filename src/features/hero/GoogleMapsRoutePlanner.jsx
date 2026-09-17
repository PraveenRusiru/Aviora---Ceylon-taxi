import { useEffect, useRef, useState, useCallback } from 'react';
import { MapPin, X, Plus, ChevronDown, Clock, MapPin as MapPinIcon, Trash2, Navigation, Search, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { GoogleMap, Marker, DirectionsService, DirectionsRenderer, LoadScript } from '@react-google-maps/api';

const containerStyle = { width: '100%', height: '400px', borderRadius: '16px' };
const center = { lat: 7.8731, lng: 80.7718 };

const libraries = ['places', 'geometry'];

const majorLocations = [
  { name: 'Colombo', coords: [6.9271, 79.8612] },
  { name: 'Bandaranaike International Airport (CMB)', coords: [7.1808, 79.8841] },
  { name: 'Kandy', coords: [7.2906, 80.6337] },
  { name: 'Galle', coords: [6.0535, 80.2210] },
  { name: 'Ella', coords: [6.8661, 81.0475] },
  { name: 'Sigiriya', coords: [7.9541, 80.7547] },
  { name: 'Nuwara Eliya', coords: [6.9497, 80.7891] },
  { name: 'Mirissa', coords: [5.9450, 80.4600] },
  { name: 'Anuradhapura', coords: [8.3114, 80.4037] },
  { name: 'Polonnaruwa', coords: [7.9403, 81.0188] },
  { name: 'Jaffna', coords: [9.6615, 80.0255] },
  { name: 'Trincomalee', coords: [8.5874, 81.2152] },
  { name: 'Batticaloa', coords: [7.7102, 81.6924] },
  { name: 'Arugam Bay', coords: [6.8350, 81.8382] },
  { name: 'Kalpitiya', coords: [8.2300, 79.7600] },
  { name: 'Mannar', coords: [8.9800, 79.9100] },
  { name: 'Negombo', coords: [7.2008, 79.8737] },
  { name: 'Bentota', coords: [6.4200, 80.0000] },
  { name: 'Hikkaduwa', coords: [6.1400, 80.1000] },
  { name: 'Dambulla', coords: [7.8600, 80.6500] },
];

const GoogleMapsRoutePlannerInner = ({ onRouteChange }) => {
  const [apiError, setApiError] = useState(false);
  const [apiKeyMissing, setApiKeyMissing] = useState(false);
  const [locations, setLocations] = useState([
    { id: 'pickup', label: 'Pickup', place: null, placeholder: 'Enter pickup location' },
    { id: 'dropoff', label: 'Drop-off', place: null, placeholder: 'Enter drop-off location' }
  ]);
  const [waypoints, setWaypoints] = useState([]);
  const [directions, setDirections] = useState(null);
  const [distance, setDistance] = useState('');
  const [duration, setDuration] = useState('');
  const [mapInstance, setMapInstance] = useState(null);
  const [autocompleteServices, setAutocompleteServices] = useState({});

  const mapRef = useRef(null);
  const directionsServiceRef = useRef(null);
  const directionsRendererRef = useRef(null);

  useEffect(() => {
    const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
    if (!apiKey) {
      console.warn('Google Maps API key not configured. Set VITE_GOOGLE_MAPS_API_KEY in .env file.');
      setApiKeyMissing(true);
    }
  }, []);

  const initializeAutocomplete = useCallback((inputRef, index) => {
    if (!inputRef.current || !window.google) return;

    const autocomplete = new window.google.maps.places.Autocomplete(inputRef.current, {
      types: ['geocode', 'establishment'],
      componentRestrictions: { country: 'lk' },
      fields: ['place_id', 'geometry', 'name', 'formatted_address'],
    });

    autocomplete.addListener('place_changed', () => {
      const place = autocomplete.getPlace();
      if (!place.geometry) return;

      updateLocation(index, {
        place,
        name: place.name,
        address: place.formatted_address,
        coords: { lat: place.geometry.location.lat(), lng: place.geometry.location.lng() }
      });
    });

    setAutocompleteServices(prev => ({ ...prev, [index]: autocomplete }));
  }, []);

  const updateLocation = (index, locationData) => {
    setLocations(prev => prev.map((loc, i) => i === index ? { ...loc, ...locationData } : prev[i]));
    setWaypoints(prev => prev.map((wp, i) => i === index - 2 ? { ...wp, ...locationData } : wp));
  };

  const addWaypoint = () => {
    const newWaypoint = {
      id: `waypoint-${Date.now()}`,
      label: `Waypoint ${waypoints.length + 1}`,
      place: null,
      placeholder: `Enter waypoint ${waypoints.length + 1}`
    };
    setWaypoints(prev => [...prev, newWaypoint]);
  };

  const removeWaypoint = (id) => {
    setWaypoints(prev => prev.filter(wp => wp.id !== id));
  };

  const calculateRoute = useCallback(() => {
    if (!directionsServiceRef.current || !directionsRendererRef.current || !mapInstance) return;

    const validLocations = locations.filter(l => l.place?.geometry);
    if (validLocations.length < 2) return;

    const origin = validLocations[0].place.geometry.location;
    const destination = validLocations[validLocations.length - 1].place.geometry.location;
    const waypts = validLocations.slice(1, -1).map(loc => ({
      location: loc.place.geometry.location,
      stopover: true
    }));

    directionsServiceRef.current.route({
      origin,
      destination,
      waypoints: waypts,
      travelMode: window.google.maps.TravelMode.DRIVING,
      optimizeWaypoints: false,
      provideRouteAlternatives: false,
    }, (result, status) => {
      if (status === window.google.maps.DirectionsStatus.OK) {
        directionsRendererRef.current.setDirections(result);
        setDirections(result);

        const route = result.routes[0];
        let totalDistance = 0;
        let totalDuration = 0;
        route.legs.forEach(leg => {
          totalDistance += leg.distance.value;
          totalDuration += leg.duration.value;
        });

        setDistance(`${(totalDistance / 1000).toFixed(1)} km`);
        const hours = Math.floor(totalDuration / 3600);
        const minutes = Math.floor((totalDuration % 3600) / 60);
        setDuration(`${hours > 0 ? `${hours}h ` : ''}${minutes}m`);

        onRouteChange?.({
          distance: `${(totalDistance / 1000).toFixed(1)} km`,
          duration: `${hours > 0 ? `${hours}h ` : ''}${minutes}m`,
          legs: route.legs.map(leg => ({
            from: leg.start_address,
            to: leg.end_address,
            distance: leg.distance.text,
            duration: leg.duration.text
          }))
        });
      }
    });
  }, [locations]);

  useEffect(() => {
    if (locations.every(l => l.place?.geometry)) {
      calculateRoute();
    }
  }, [locations, calculateRoute]);

  const onMapLoad = (map) => {
    setMapInstance(map);
    if (directionsRendererRef.current) {
      directionsRendererRef.current.setMap(map);
    }
  };

  const handleInputRef = (index) => (ref) => {
    if (ref && !autocompleteServices[index]) {
      initializeAutocomplete({ current: ref }, index);
    }
  };

  const getInputId = (index) => `location-input-${index}`;

  if (apiKeyMissing) {
    return (
      <div className="relative w-full h-96 rounded-2xl overflow-hidden bg-brand-900 flex items-center justify-center p-8">
        <motion.div
          className="text-center text-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="w-16 h-16 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="h-8 w-8 text-amber-400" />
          </div>
          <h3 className="text-lg font-semibold mb-2">Route Planner Unavailable</h3>
          <p className="text-slate-400 text-sm mb-4 max-w-sm mx-auto">
            Google Maps API key not configured. Add <code className="font-mono bg-brand-800 px-1.5 py-0.5 rounded">VITE_GOOGLE_MAPS_API_KEY</code> to your <code className="font-mono bg-brand-800 px-1.5 py-0.5 rounded">.env</code> file to enable the route planner.
          </p>
          <p className="text-xs text-slate-500">The booking form above works without the map.</p>
        </motion.div>
      </div>
    );
  }

  if (!import.meta.env.VITE_GOOGLE_MAPS_API_KEY) {
    return null;
  }

  if (apiError) {
    return (
      <div className="relative w-full h-96 rounded-2xl overflow-hidden bg-brand-900 flex items-center justify-center p-8">
        <motion.div
          className="text-center text-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="h-8 w-8 text-red-400" />
          </div>
          <h3 className="text-lg font-semibold mb-2">Google Maps APIs Not Enabled</h3>
          <p className="text-slate-400 text-sm mb-4 max-w-sm mx-auto">
            Enable these APIs in <a href="https://console.cloud.google.com/apis/library" target="_blank" rel="noopener noreferrer" className="text-gold-400 underline hover:text-gold-300">Google Cloud Console</a>:
          </p>
          <div className="text-xs text-slate-400 font-mono bg-brand-800 px-3 py-2 rounded text-left max-w-xs mx-auto space-y-1">
            <div>• Maps JavaScript API</div>
            <div>• Places API</div>
            <div>• Directions API</div>
          </div>
          <p className="text-xs text-slate-500 mt-3">API Key: VITE_GOOGLE_MAPS_API_KEY</p>
        </motion.div>
      </div>
    );
  }

  return (
    <LoadScript
      googleMapsApiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY}
      libraries={libraries}
      version="weekly"
    >
      <div className="relative w-full rounded-2xl overflow-hidden bg-brand-900">
        <div className="p-4 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-3"
          >
            {locations.map((location, index) => (
              <motion.div
                key={location.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative flex items-center gap-3"
              >
                <div className="relative flex items-center gap-3 flex-1 min-w-0">
                  <div className="p-2 bg-gold-500 rounded-xl flex-shrink-0">
                    {index === 0 ? <MapPinIcon className="h-5 w-5 text-white" /> : <MapPin className="h-5 w-5 text-white" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-white/600 uppercase tracking-wide">{location.label}</p>
                    <input
                      ref={handleInputRef(index)}
                      id={getInputId(index)}
                      type="text"
                      value={location.place?.name || ''}
                      placeholder={location.placeholder}
                      onChange={(e) => {
                        if (!location.place) {
                          updateLocation(index, { name: e.target.value });
                        }
                      }}
                      className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-gold-500 transition-colors"
                    />
                  </div>
                </div>
                {index > 1 && (
                  <motion.button
                    onClick={() => removeWaypoint(waypoints[index - 2].id)}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-xl transition-colors"
                    aria-label="Remove waypoint"
                  >
                    <Trash2 className="h-5 w-5" />
                  </motion.button>
                )}
              </motion.div>
            ))}

            <motion.button
              onClick={addWaypoint}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white text-sm font-medium hover:bg-white/20 hover:border-gold-500/50 transition-colors"
            >
              <Plus className="h-5 w-5 text-gold-400" />
              <span>Add Waypoint</span>
            </motion.button>
          </motion.div>

          {locations.filter(l => l.place).length >= 2 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="pt-4 border-t border-white/10 space-y-3"
            >
              <div className="flex items-center gap-3 p-4 bg-white/5 border border-white/10 rounded-xl">
                <div className="p-3 bg-gold-500 rounded-xl">
                  <Clock className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-white/600">Estimated Duration</p>
                  <p className="text-xl font-bold text-white">{duration || 'Calculating...'}</p>
                </div>
                <div className="flex-1 text-right">
                  <p className="text-sm text-white/600">Total Distance</p>
                  <p className="text-xl font-bold text-white">{distance || 'Calculating...'}</p>
                </div>
              </div>

              <DirectionsService
                options={{
                  origin: locations[0]?.place?.geometry?.location,
                  destination: locations[locations.length - 1]?.place?.geometry?.location,
                  waypoints: locations.slice(1, -1).map(l => ({
                    location: l.place.geometry.location,
                    stopover: true
                  })),
                  travelMode: window.google.maps.TravelMode.DRIVING,
                }}
                onLoad={directions => {
                  const route = directions.routes[0];
                  let totalDistance = 0;
                  let totalDuration = 0;
                  route.legs.forEach(leg => {
                    totalDistance += leg.distance.value;
                    totalDuration += leg.duration.value;
                  });
                  setDistance(`${(totalDistance / 1000).toFixed(1)} km`);
                  const hours = Math.floor(totalDuration / 3600);
                  const minutes = Math.floor((totalDuration % 3600) / 60);
                  setDuration(`${hours > 0 ? `${hours}h ` : ''}${minutes}m`);
                }}
              >
                <DirectionsRenderer
                  options={{
                    suppressMarkers: true,
                    polylineOptions: {
                      strokeColor: '#d8a747',
                      strokeWeight: 5,
                      strokeOpacity: 0.8,
                    },
                  }}
                />
              </DirectionsService>
            </motion.div>
          )}

          <div className="absolute bottom-4 left-4 right-4 flex justify-center">
            <motion.button
              onClick={() => {
                if (mapInstance && directionsRendererRef.current && locations.every(l => l.place?.geometry)) {
                  calculateRoute();
                }
              }}
              className="mx-auto px-6 py-3 bg-gold-500 text-white rounded-xl font-medium hover:bg-gold-600 transition-colors shadow-lg"
              disabled={!mapInstance || locations.some(l => !l.place?.geometry)}
            >
              <Navigation className="h-5 w-5 mr-2" />
              Get Route & Directions
            </motion.button>
          </div>
        </div>

        <div className="relative h-96 rounded-b-2xl overflow-hidden">
          <GoogleMap
            mapContainerStyle={containerStyle}
            center={center}
            zoom={8}
            onLoad={onMapLoad}
            mapContainerClassName="rounded-b-2xl"
          >
            {locations.map((location, index) => (
              location.place?.geometry && (
                <Marker
                  key={location.id}
                  position={location.place.geometry.location}
                  title={location.label}
                  icon={{
                    url: index === 0 ? 'https://maps.gstatic.com/mapfiles/ms2/micons/green-dot.png' :
                         index === locations.length - 1 ? 'https://maps.gstatic.com/mapfiles/ms2/micons/red-dot.png' :
                         'https://maps.gstatic.com/mapfiles/ms2/micons/yellow-dot.png',
                    scaledSize: new window.google.maps.Size(32, 32),
                  }}
                >
                  <div className="p-2 bg-white rounded-lg shadow-lg">
                    <p className="font-bold text-brand-900">{location.label}</p>
                    <p className="text-sm text-slate-600">{location.place.formatted_address}</p>
                  </div>
                </Marker>
              )
            ))}
            <DirectionsRenderer
              ref={directionsRendererRef}
              options={{
                suppressMarkers: true,
                polylineOptions: {
                  strokeColor: '#d8a747',
                  strokeWeight: 5,
                  strokeOpacity: 0.8,
                },
              }}
            />
          </GoogleMap>
        </div>
      </div>
    </LoadScript>
  );
};

const GoogleMapsRoutePlanner = ({ onRouteChange }) => {
  return (
    <GoogleMapsRoutePlannerInner onRouteChange={onRouteChange} />
  );
};

export default GoogleMapsRoutePlanner;