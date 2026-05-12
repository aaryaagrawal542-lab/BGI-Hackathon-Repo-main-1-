import { useNavigate, createFileRoute } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth-store";
import { connectSocket } from "@/lib/socket";
import { useState } from "react";
import { ArrowRight, ArrowLeft, Smartphone, Mail, User, Store, Bike, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { Logo } from "@/components/Logo";

export const Route = createFileRoute("/login")({
  component: LoginPage,
});

type Role = 'customer' | 'shopkeeper' | 'rider' | 'admin';

function LoginPage() {
  const setAuth = useAuth((s) => s.setAuth);
  const navigate = useNavigate();
  const [step, setStep] = useState<"role" | "phone" | "otp">("role");
  const [role, setRole] = useState<Role>("customer");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");

  const sendOtp = async () => {
    if (phone.length !== 10) return toast.error("Enter a valid 10-digit number");
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/auth/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone }),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success(data.demo ? `Demo OTP (1234) sent for ${role}` : `Real OTP sent to ${phone}`);
        setStep("otp");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error("Failed to send OTP");
    }
  };

  const verify = async () => {
    if (otp.length !== 4) return toast.error("Enter 4-digit OTP");
    
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/auth/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, otp, role }),
      });
      const data = await res.json();
      
      if (res.ok) {
        setAuth(data.user, data.accessToken, data.refreshToken);
        connectSocket(data.user.id, data.user.role);
        toast.success(`Logged in as ${data.user.role.toUpperCase()} 🎉`);
        
        // Redirect based on role
        if (data.user.role === 'shopkeeper') navigate({ to: "/shopkeeper" });
        else if (data.user.role === 'rider') navigate({ to: "/rider" });
        else if (data.user.role === 'admin') navigate({ to: "/admin" });
        else navigate({ to: "/" });
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error("Verification failed");
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#fcfaf8]">
      {/* Hero section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#f97316] to-[#fb923c] px-6 pb-14 pt-14 text-white">
        <button
          onClick={() => step === "role" ? navigate({ to: "/" }) : setStep(step === "otp" ? "phone" : "role")}
          className="grid h-9 w-9 place-items-center rounded-full bg-white/20"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>

        {/* Logo */}
        <div className="mt-6 flex items-center gap-2.5">
          <Logo className="h-10 w-10 text-white" />
        </div>
        <div className="mt-3 text-xl font-bold leading-snug">
          Your neighbourhood<br />grocery, delivered fast 🛵
        </div>
        <div className="mt-1 text-sm opacity-90">
          {step === 'role' ? 'Select your role to continue' : '10-minute delivery from local stores'}
        </div>

        {/* Decorative circles */}
        <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/10" />
        <div className="absolute -right-4 top-20 h-24 w-24 rounded-full bg-white/10" />
      </div>

      {/* Form card */}
      <div className="-mt-6 flex-1 rounded-t-3xl bg-white px-5 pt-7 pb-10 shadow-xl">
        {step === "role" ? (
          <>
            <div className="text-xl font-bold">I want to login as</div>
            <div className="mt-1 text-sm text-muted-foreground">
              Choose your profile type to proceed
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <RoleButton 
                active={role === 'customer'} 
                onClick={() => setRole('customer')} 
                icon={<User className="h-5 w-5" />} 
                label="Customer" 
              />
              <RoleButton 
                active={role === 'shopkeeper'} 
                onClick={() => setRole('shopkeeper')} 
                icon={<Store className="h-5 w-5" />} 
                label="Shopkeeper" 
              />
              <RoleButton 
                active={role === 'rider'} 
                onClick={() => setRole('rider')} 
                icon={<Bike className="h-5 w-5" />} 
                label="Delivery Partner" 
              />
              <RoleButton 
                active={role === 'admin'} 
                onClick={() => setRole('admin')} 
                icon={<ShieldCheck className="h-5 w-5" />} 
                label="Admin" 
              />
            </div>

            <button
              onClick={() => setStep("phone")}
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#f97316] py-4 text-sm font-bold text-white shadow-sm active:scale-[0.98] transition-all"
            >
              Continue with {role} <ArrowRight className="h-4 w-4" />
            </button>
          </>
        ) : step === "phone" ? (
          <>
            <div className="text-xl font-bold">Login as {role}</div>
            <div className="mt-1 text-sm text-muted-foreground">
              We'll send you a one-time password via SMS
            </div>

            <div className="mt-6">
              <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Mobile number
              </label>
              <div className="mt-2 flex items-center gap-2 rounded-2xl border-2 border-border bg-secondary/30 px-4 focus-within:border-[#f97316] transition-colors">
                <div className="flex items-center gap-1.5 border-r border-border pr-3 py-3">
                  <span className="text-base">🇮🇳</span>
                  <span className="text-sm font-bold">+91</span>
                </div>
                <input
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                  placeholder="98765 43210"
                  className="flex-1 bg-transparent py-3 text-sm font-medium outline-none placeholder:text-muted-foreground/60"
                />
                <Smartphone className="h-4 w-4 text-muted-foreground" />
              </div>
            </div>

            <button
              onClick={sendOtp}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#f97316] py-4 text-sm font-bold text-white shadow-sm active:scale-[0.98] transition-all"
            >
              Get OTP <ArrowRight className="h-4 w-4" />
            </button>

            <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
              <div className="h-px flex-1 bg-border" />
              <span>or continue with</span>
              <div className="h-px flex-1 bg-border" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button className="flex items-center justify-center gap-2 rounded-2xl border-2 border-border py-3 text-sm font-semibold active:scale-[0.98]">
                <Mail className="h-4 w-4" /> Email
              </button>
              <button className="flex items-center justify-center gap-2 rounded-2xl border-2 border-[#25D366]/30 bg-[#25D366]/5 py-3 text-sm font-semibold text-[#25D366] active:scale-[0.98]">
                <span className="text-base">💬</span> WhatsApp
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="text-xl font-bold">Verify OTP</div>
            <div className="mt-1 text-sm text-muted-foreground">
              Sent to +91 {phone}.{" "}
              <button onClick={() => setStep("phone")} className="font-bold text-[#f97316]">
                Change
              </button>
            </div>

            {/* OTP boxes */}
            <div className="mt-7 flex justify-center gap-3">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={`grid h-14 w-14 place-items-center rounded-2xl border-2 text-xl font-extrabold transition-all ${
                    otp.length > i
                      ? "border-[#f97316] bg-[#fff7f0] text-[#f97316]"
                      : "border-border bg-secondary/30"
                  }`}
                >
                  {otp[i] ?? ""}
                </div>
              ))}
            </div>

            {/* Hidden real input for mobile keyboard */}
            <input
              autoFocus
              type="tel"
              inputMode="numeric"
              maxLength={4}
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
              className="sr-only"
            />

            {/* Number pad */}
            <div className="mt-6 grid grid-cols-3 gap-2">
              {["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "⌫"].map((k) => (
                <button
                  key={k || "empty"}
                  onClick={() => {
                    if (k === "⌫") setOtp((v) => v.slice(0, -1));
                    else if (k && otp.length < 4) setOtp((v) => v + k);
                  }}
                  disabled={!k}
                  className={`rounded-2xl py-3.5 text-lg font-bold transition-all active:scale-95 ${
                    k ? "bg-secondary/50 hover:bg-secondary" : "opacity-0 pointer-events-none"
                  }`}
                >
                  {k}
                </button>
              ))}
            </div>

            <button
              onClick={verify}
              className="mt-4 w-full rounded-2xl bg-[#f97316] py-4 text-sm font-bold text-white shadow-sm active:scale-[0.98] transition-all"
            >
              Verify & Continue →
            </button>

            <button className="mt-3 w-full text-center text-sm text-muted-foreground">
              Resend OTP in{" "}
              <span className="font-bold text-[#f97316]">30s</span>
            </button>
          </>
        )}
      </div>
    </div>
  );
}

function RoleButton({ active, onClick, icon, label }: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string }) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-2 rounded-2xl border-2 p-4 transition-all active:scale-95 ${
        active 
          ? "border-[#f97316] bg-[#fff7f0] text-[#f97316]" 
          : "border-border bg-secondary/20 text-muted-foreground hover:border-border/80"
      }`}
    >
      <div className={`grid h-10 w-10 place-items-center rounded-xl ${active ? "bg-[#f97316] text-white" : "bg-white text-muted-foreground shadow-sm"}`}>
        {icon}
      </div>
      <span className="text-xs font-bold text-center">{label}</span>
    </button>
  );
}
