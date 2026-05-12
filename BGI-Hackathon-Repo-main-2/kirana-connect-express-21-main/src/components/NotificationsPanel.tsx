import { useState, useEffect } from "react";
import { useAuth } from "@/lib/auth-store";
import { socket } from "@/lib/socket";
import { Bell, X, Check, CheckCircle2, Package, Truck, AlertTriangle } from "lucide-react";

export function NotificationsPanel({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen && user) {
      fetchNotifications();
    }
  }, [isOpen, user]);

  useEffect(() => {
    socket.on("new_notification", (data) => {
      setNotifications((prev) => [data, ...prev]);
    });
    return () => {
      socket.off("new_notification");
    };
  }, []);

  const fetchNotifications = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/notifications/${user?.id}`);
      const data = await res.json();
      setNotifications(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (id: string) => {
    try {
      await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/notifications/${id}/read`, {
        method: "PATCH",
      });
      setNotifications((prev) =>
        prev.map((n) => (n._id === id ? { ...n, isRead: true } : n))
      );
    } catch (err) {
      console.error(err);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end bg-black/40 backdrop-blur-sm">
      <div className="w-full max-w-sm bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        <div className="flex items-center justify-between p-4 border-b border-border/50 bg-[#f97316] text-white">
          <div className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            <span className="font-bold">Notifications</span>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-white/20 rounded-full transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-secondary/10">
          {loading ? (
            <div className="flex justify-center p-8"><div className="animate-spin h-6 w-6 border-2 border-[#f97316] border-t-transparent rounded-full" /></div>
          ) : notifications.length === 0 ? (
            <div className="text-center p-8 text-muted-foreground flex flex-col items-center">
              <Bell className="h-10 w-10 opacity-20 mb-3" />
              <p>No new notifications</p>
            </div>
          ) : (
            notifications.map((n) => {
              const Icon = n.type === 'order_status' ? Package :
                           n.type === 'payment_alert' ? CheckCircle2 :
                           n.type === 'rider_assignment' ? Truck : AlertTriangle;
              
              return (
                <div 
                  key={n._id || Math.random()} 
                  className={`p-4 rounded-2xl border ${n.isRead ? 'border-border bg-white opacity-70' : 'border-[#f97316]/30 bg-orange-50/50'} shadow-sm relative`}
                  onClick={() => markAsRead(n._id)}
                >
                  {!n.isRead && <div className="absolute top-2 right-2 h-2 w-2 rounded-full bg-[#f97316]" />}
                  <div className="flex gap-3">
                    <div className={`mt-0.5 h-8 w-8 rounded-full flex items-center justify-center shrink-0 ${n.isRead ? 'bg-secondary text-muted-foreground' : 'bg-[#f97316] text-white'}`}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="font-bold text-sm text-foreground">{n.title}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">{n.body}</div>
                      <div className="text-[10px] font-bold text-muted-foreground uppercase mt-2">
                        {new Date(n.createdAt).toLocaleString()}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
