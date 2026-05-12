import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { socket } from '@/lib/socket';

// Fix for default marker icons in Leaflet + React
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

// Custom Rider Icon
const riderIcon = L.divIcon({
  className: 'custom-rider-icon',
  html: `<div class="bg-[#f97316] p-2 rounded-full border-2 border-white shadow-lg animate-bounce">🚴</div>`,
  iconSize: [40, 40],
  iconAnchor: [20, 20],
});

interface LiveTrackingMapProps {
  orderId: string;
  initialRiderPos?: [number, number];
  shopPos: [number, number];
  customerPos: [number, number];
}

export function LiveTrackingMap({ orderId, initialRiderPos, shopPos, customerPos }: LiveTrackingMapProps) {
  const [riderPos, setRiderPos] = useState<[number, number] | null>(initialRiderPos || null);

  useEffect(() => {
    // Join tracking room
    socket.emit('join_order_tracking', orderId);

    // Listen for rider location updates
    socket.on('rider_location_updated', (data) => {
      if (data.orderId === orderId) {
        setRiderPos([data.lat, data.lng]);
      }
    });

    return () => {
      socket.off('rider_location_updated');
    };
  }, [orderId]);

  return (
    <div className="h-[300px] w-full rounded-2xl overflow-hidden shadow-inner border border-border/20 relative">
      <MapContainer 
        center={riderPos || shopPos} 
        zoom={15} 
        scrollWheelZoom={false}
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {/* Shop Marker */}
        <Marker position={shopPos}>
          <Popup>Shop Pickup Point</Popup>
        </Marker>

        {/* Customer Marker */}
        <Marker position={customerPos}>
          <Popup>Delivery Destination</Popup>
        </Marker>

        {/* Live Rider Marker */}
        {riderPos && (
          <Marker position={riderPos} icon={riderIcon}>
            <Popup>Rider is here!</Popup>
          </Marker>
        )}

        <MapUpdater center={riderPos || shopPos} />
      </MapContainer>
    </div>
  );
}

function MapUpdater({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    if (center) map.setView(center);
  }, [center, map]);
  return null;
}
