import { Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Globe className="w-8 h-8" />
            <div>
              <span className="font-display font-bold">Simon</span>
              <span className="block text-xs opacity-70 leading-tight">
                Worldwide Investigations
              </span>
            </div>
          </div>

          {/* Copyright */}
          <p className="text-sm opacity-60">
            © {new Date().getFullYear()} Simon Worldwide Investigations. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
