import { Crosshair, Heart } from "lucide-react";
import { SiWhatsapp, SiYoutube } from "react-icons/si";

export function Footer() {
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(window.location.hostname);

  return (
    <footer className="bg-gaming-dark border-t border-border py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <img
              src="/assets/generated/ff-logo-transparent.dim_200x200.png"
              alt="BYFWG"
              className="w-8 h-8 object-contain opacity-70"
            />
            <div>
              <div className="font-display font-black uppercase text-sm text-foreground">
                Build Your Future With Game
              </div>
              <div className="text-xs text-muted-foreground">
                Free Fire Headshot Zone
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="https://wa.me/601112345678"
              target="_blank"
              rel="noopener noreferrer"
              className="text-whatsapp hover:text-whatsapp/80 transition-colors"
              aria-label="WhatsApp"
            >
              <SiWhatsapp className="w-5 h-5" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-destructive hover:text-destructive/80 transition-colors"
              aria-label="YouTube"
            >
              <SiYoutube className="w-5 h-5" />
            </a>
          </div>

          {/* Attribution */}
          <div className="text-xs text-muted-foreground text-center sm:text-right">
            <div>© {year} Build Your Future With Game</div>
            <div className="mt-0.5">
              Built with{" "}
              <Heart className="inline w-3 h-3 text-destructive fill-destructive" />{" "}
              using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                caffeine.ai
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
