import { Outlet, NavLink } from "react-router-dom";
import { Waves } from "lucide-react";

export default function RootLayout() {
  const link = ({ isActive }: { isActive: boolean }) =>
    isActive ? "text-navy font-medium" : "opacity-80 hover:opacity-100";

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b">
        <nav className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Waves />
            <span className="font-semibold">Harborline</span>
          </div>
          <div className="flex gap-6 text-sm">
            <NavLink to="/" className={link}>Home</NavLink>
            <NavLink to="/services" className={link}>Services</NavLink>
            <NavLink to="/about" className={link}>About</NavLink>
          </div>
        </nav>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t">
        <div className="mx-auto max-w-6xl px-4 py-8 text-sm opacity-80">
          © {new Date().getFullYear()} Harborline Digital — Smart design. Smooth sailing.
        </div>
      </footer>
    </div>
  );
}

