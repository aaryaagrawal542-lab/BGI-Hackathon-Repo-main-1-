import { useState, useEffect } from 'react';
import { socket } from '@/lib/socket';

export function useShopStatus(shopId: string, initialIsOpen: boolean = true) {
  const [isOpen, setIsOpen] = useState(initialIsOpen);
  const [closeReason, setCloseReason] = useState<string | null>(null);
  const [nextOpen, setNextOpen] = useState<string | null>(null);

  useEffect(() => {
    // Initial fetch
    fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/stores/${shopId}/live-status`)
      .then(res => res.json())
      .then(data => {
        if (data.isOpen !== undefined) {
          setIsOpen(data.isOpen);
          setCloseReason(data.closeReason);
          setNextOpen(data.nextOpenTime);
        }
      })
      .catch(console.error);

    // Socket listener
    const onStatusChange = (data: any) => {
      if (data.shopId === shopId) {
        setIsOpen(data.isOpen);
        setCloseReason(data.reason);
        setNextOpen(data.nextOpen);
      }
    };

    socket.on('store_status_changed', onStatusChange);
    return () => {
      socket.off('store_status_changed', onStatusChange);
    };
  }, [shopId]);

  return { isOpen, closeReason, nextOpen };
}
