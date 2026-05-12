import { useEffect, useState } from 'react';
import { socket } from '@/lib/socket';
import { useApp, type OrderStatus } from '@/lib/store';
import { toast } from 'sonner';

export function useLiveOrderTracking(orderId: string) {
  const [status, setStatus] = useState<OrderStatus | null>(null);
  const [riderLocation, setRiderLocation] = useState<[number, number] | null>(null);
  const advanceOrder = useApp((s) => s.advanceOrder);

  useEffect(() => {
    if (!orderId) return;

    socket.emit('join_order_tracking', orderId);

    socket.on('order_status_changed', (data) => {
      if (data._id === orderId || data.id === orderId) {
        setStatus(data.status);
        advanceOrder(orderId, data.status);
        toast.info(`Order status updated: ${data.status}`);
      }
    });

    socket.on('rider_location_updated', (data) => {
      if (data.orderId === orderId) {
        setRiderLocation([data.lat, data.lng]);
      }
    });

    return () => {
      socket.off('order_status_changed');
      socket.off('rider_location_updated');
    };
  }, [orderId, advanceOrder]);

  return { status, riderLocation };
}
