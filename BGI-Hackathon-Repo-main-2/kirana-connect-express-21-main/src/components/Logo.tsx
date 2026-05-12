import { Link } from "@tanstack/react-router";

export function Logo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <Link to="/" className="flex items-center gap-2 active:scale-95 transition-transform">
      <div className={`flex ${className} items-center justify-center rounded-full bg-gradient-to-br from-[#f97316] to-[#fb923c] text-white shadow-sm shadow-[#f97316]/20`}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-[60%] h-[60%]">
          <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12 5a7.5 7.5 0 014.28 13.682l-3.344-4.83a2.25 2.25 0 00-3.872 0l-3.344 4.83A7.5 7.5 0 0112 5z" clipRule="evenodd" />
        </svg>
      </div>
      <span className="text-xl font-black tracking-tight text-[#f97316]">NearCart</span>
    </Link>
  );
}
