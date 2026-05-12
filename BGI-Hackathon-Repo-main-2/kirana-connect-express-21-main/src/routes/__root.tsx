import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useLocation,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { Toaster } from "sonner";
import { BottomNav } from "@/components/BottomNav";
import { ActiveOrderBar } from "@/components/ActiveOrderBar";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Kirana Express — Local groceries in 10 min" },
      {
        name: "description",
        content:
          "Order groceries, vegetables, fruits and medicines from trusted local kirana shops in your colony. Delivered in 10–15 minutes. No dark stores, lower prices.",
      },
      { name: "theme-color", content: "#f97316" },
      { property: "og:title", content: "NearCart — Hyperlocal grocery from local kirana stores" },
      { property: "og:description", content: "Order from your nearest trusted kirana shop. 10 min delivery, no dark stores." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" },
      { rel: "manifest", href: "/manifest.json" },
      { rel: "apple-touch-icon", href: "/icon-192.png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

const HIDE_NAV_PREFIXES = ["/login", "/checkout", "/order/", "/shopkeeper", "/rider", "/admin"];

import { useEffect } from "react";
import { useAuth } from "@/lib/auth-store";
import { connectSocket } from "@/lib/socket";

import { NotificationsPanel } from "@/components/NotificationsPanel";

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const location = useLocation();
  const showNav = !HIDE_NAV_PREFIXES.some((p) => location.pathname.startsWith(p));
  const { user, isNotificationOpen, toggleNotification } = useAuth();

  useEffect(() => {
    if (user) {
      connectSocket(user.id, user.role);
    }
  }, [user]);

  return (
    <QueryClientProvider client={queryClient}>
      <div className="mx-auto flex min-h-screen w-full md:max-w-3xl lg:max-w-5xl xl:max-w-6xl flex-col bg-background shadow-2xl md:border-x md:border-border/40">
        <div className={`flex-1 ${showNav ? "pb-20" : ""}`}>
          <Outlet />
        </div>
        {showNav && <ActiveOrderBar />}
        {showNav && (
          <div className="mx-auto w-full md:max-w-3xl lg:max-w-5xl xl:max-w-6xl">
            <BottomNav />
          </div>
        )}
      </div>
      <NotificationsPanel isOpen={isNotificationOpen} onClose={toggleNotification} />
      <Toaster position="top-center" richColors closeButton />
    </QueryClientProvider>
  );
}
