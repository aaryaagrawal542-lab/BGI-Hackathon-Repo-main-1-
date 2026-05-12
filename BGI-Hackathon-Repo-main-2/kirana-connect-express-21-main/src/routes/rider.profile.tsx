import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ShieldCheck, Check, ChevronRight, LogOut, Phone, Mail, Award, Settings, Bell, HelpCircle } from "lucide-react";
import { useApp } from "@/lib/store";
import { toast } from "sonner";

export const Route = createFileRoute("/rider/profile")({
  component: RiderProfile,
});

function RiderProfile() {
  const setUser = useApp((s) => s.setUser);
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);
    toast.success("Logged out successfully");
    navigate({ to: "/login" });
  };
  const verifications = [
    { label: "Aadhaar Card", verified: true },
    { label: "PAN Card", verified: true },
    { label: "Driving License", verified: true },
    { label: "Vehicle RC", verified: true },
    { label: "Police Clearance", verified: true },
    { label: "Selfie KYC", verified: true },
    { label: "Bank Account", verified: true },
    { label: "Emergency Contact", verified: true },
  ];

  return (
    <div className="space-y-6 px-4 pt-6 pb-20">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-black text-foreground">My Profile</h2>
        <button 
          onClick={handleLogout}
          className="grid h-9 w-9 place-items-center rounded-xl bg-red-50 text-red-600 active:scale-90 transition-transform"
        >
          <LogOut className="h-5 w-5" />
        </button>
      </div>

      <div className="rounded-3xl border border-border/40 bg-white p-5 shadow-sm relative overflow-hidden">
        <div className="flex items-center gap-4 relative z-10">
          <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-[#f97316] to-[#fb923c] flex items-center justify-center text-xl font-black text-white shadow-lg shadow-[#f97316]/20">
            VK
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-1.5">
              <h3 className="text-lg font-black text-foreground">Vikas Kumar</h3>
              <div className="bg-[#f0fdf4] border border-[#bbf7d0] px-1.5 py-0.5 rounded-md flex items-center gap-0.5">
                 <ShieldCheck className="h-3 w-3 text-[#059669]" />
                 <span className="text-[9px] font-black text-[#059669] uppercase">Verified</span>
              </div>
            </div>
            <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-0.5">Rider ID: RD-100482</div>
            <div className="mt-2 flex items-center gap-3">
               <button 
                onClick={() => toast.success("Opening dialer...")}
                className="flex items-center gap-1 text-[11px] font-bold text-[#f97316]"
               >
                  <Phone className="h-3 w-3" /> +91 98765 43210
               </button>
               <button 
                onClick={() => toast.info("Email app opening...")}
                className="flex items-center gap-1 text-[11px] font-bold text-muted-foreground"
               >
                  <Mail className="h-3 w-3" /> vikas.k@nearcart.app
               </button>
            </div>
          </div>
        </div>
        {/* Abstract Background Element */}
        <div className="absolute right-[-20px] top-[-20px] h-32 w-32 rounded-full bg-secondary/30" />
      </div>

      <div className="grid grid-cols-3 gap-2">
         <ProfileStat icon={Settings} label="Config" onClick={() => toast.info("Device settings")} />
         <ProfileStat icon={Bell} label="Alerts" onClick={() => toast.info("Notification center")} />
         <ProfileStat icon={HelpCircle} label="Support" onClick={() => toast.success("Connecting to partner helpdesk...")} />
      </div>

      <div className="rounded-3xl border border-border/40 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between mb-4">
           <h3 className="text-xs font-black uppercase tracking-[0.15em] text-muted-foreground">KYC & Verifications</h3>
           <div className="flex items-center gap-1 text-[10px] font-black text-emerald-600 uppercase tracking-tighter">
             <Award className="h-3 w-3" /> Platinum Tier
           </div>
        </div>
        <div className="grid grid-cols-1 gap-3">
          {verifications.map((v) => (
            <div 
              key={v.label} 
              onClick={() => toast.success(`${v.label} is valid until 2027`)}
              className="flex items-center justify-between p-3 rounded-2xl bg-[#fcfaf8] border border-border/20 transition-all hover:border-[#f97316]/30 cursor-pointer active:scale-[0.99]"
            >
              <span className="text-sm font-bold text-foreground">{v.label}</span>
              <div className="flex items-center gap-1.5 rounded-lg bg-white px-2 py-1 shadow-sm border border-border/40">
                <div className="h-4 w-4 rounded-full bg-emerald-100 flex items-center justify-center">
                   <Check className="h-2.5 w-2.5 text-emerald-600" strokeWidth={3} />
                </div>
                <span className="text-[10px] font-black text-emerald-600 uppercase">Verified</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button 
        onClick={() => toast.info("Privacy vault locked. No changes needed.")}
        className="w-full flex items-center justify-between p-5 rounded-3xl border-2 border-dashed border-border/60 text-muted-foreground hover:bg-secondary/20 transition-colors active:scale-95"
      >
         <div className="flex items-center gap-3">
            <ShieldCheck className="h-5 w-5" />
            <span className="text-sm font-bold">Privacy & Security Settings</span>
         </div>
         <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  );
}

function ProfileStat({ icon: Icon, label, onClick }: any) {
  return (
    <button 
      onClick={onClick}
      className="flex flex-col items-center gap-2 rounded-2xl bg-white border border-border/40 p-4 shadow-sm active:scale-95 transition-transform"
    >
       <div className="h-8 w-8 rounded-xl bg-[#f97316]/10 flex items-center justify-center">
          <Icon className="h-4 w-4 text-[#f97316]" />
       </div>
       <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{label}</span>
    </button>
  );
}
