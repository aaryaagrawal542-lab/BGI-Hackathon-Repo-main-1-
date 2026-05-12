import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet-routing-machine';
import 'leaflet/dist/leaflet.css';
import { socket } from '@/lib/socket';

const riderIcon = L.divIcon({
  className: 'rider-marker',
  html: `<div class="bg-blue-600 p-2 rounded-full border-2 border-white shadow-lg">🛵</div>`,
  iconSize: [40, 40],
  iconAnchor: [20, 20],
});

interface RiderMapProps {
  orderId: string;
  shopPos: [number, number];
  customerPos: [number, number];
  status: string;
}

export function RiderMap({ orderId, shopPos, customerPos, status }: RiderMapProps) {
  const [currentPos, setCurrentPos] = useState<[number, number] | null>(null);

  useEffect(() => {
    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setCurrentPos([latitude, longitude]);
        
        // Emit location to backend & other users
        socket.emit('update_rider_location', {
          orderId,
          lat: latitude,
          lng: longitude,
          timestamp: new Date()
        });
      },
      (err) => console.error(err),
      { enableHighAccuracy: true }
    );

    return () => navigator.geolocation.clearWatch(watchId);
  }, [orderId]);

  return (
    <div className="h-[400px] w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
      <MapContainer 
        center={currentPos || shopPos} 
        zoom={15} 
        className="h-full w-full"
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        
        {currentPos && <Marker position={currentPos} icon={riderIcon} />}
        
        <Marker position={shopPos}><Popup>Shop</Popup></Marker>
        <Marker position={customerPos}><Popup>Customer</Popup></Marker>

        <RoutingMachine 
          from={currentPos || shopPos} 
          to={status === 'packing' || status === 'accepted' ? shopPos : customerPos} 
        />
      </MapContainer>
    </div>
  );
}

// Leaflet Routing Machine Wrapper
function RoutingMachine({ from, to }: { from: [number, number], to: [number, number] }) {
  const map = useMap();

  useEffect(() => {
    if (!map || !from || !to) return;

    const routingControl = (L as any).Routing.control({
      waypoints: [L.latLng(from[0], from[1]), L.latLng(to[0], to[1])],
      lineOptions: {
        styles: [{ color: '#f97316', weight: 6 }]
      },
      addWaypoints: false,
      draggableWaypoints: false,
      fitSelectedRoutes: true,
      show: false // Hide text instructions for clean UI
    }).addTo(map);

    return () => map.removeControl(routingControl);
  }, [map, from, to]);

  return null;
}
