import { colors, typography, spacing } from "@/src/design-system/tokens";

import React, { useState, useEffect } from "react";
import { useIsDesktop } from "@/src/shared/hooks";

export interface HeaderAction {
  id: string;
  label: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
}

interface HeaderProps {
  onMenuClick?: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const isDesktop = useIsDesktop();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMenuClick = () => {
    setIsMenuOpen(!isMenuOpen);
    onMenuClick?.();
  };

  return (
    <header
      className={`w-full`}
      data-node-id="199:1199"
      style={{
        background: isScrolled 
          ? "linear-gradient(to right, rgba(255, 161, 51, 0.4) 14%, rgba(219, 93, 13, 0.4) 95%)"
          : "linear-gradient(to right, rgba(255, 161, 51, 1) 14%, rgba(219, 93, 13, 1) 95%)",
        minHeight: "64px",
        display: "flex",
        position: "fixed",
        alignItems: "center",
        justifyContent: "space-between",
        paddingLeft: "1rem",
        paddingRight: "1rem",
        left: 0,
        width: "100%",
        zIndex: 9999,
        transition: "background 0.3s ease-in-out",
        backdropFilter: isScrolled ? "blur(10px)" : "none"
      }}
    >
      {/* Left: Logo */}
      <div className="flex-shrink-0">
        <img
          src="/assets/png/LOGO.png"
          alt="ELYNA Logo"
          style={{ height: "35px", width: "93px" }}
        />
      </div>

      {/* Right: Actions and Menu */}
      <div className="flex items-center gap-4 relative">
   

        {/* Menu Button - Solo en mobile */}
        {!isDesktop && (
          <button
            onClick={handleMenuClick}
            className="flex-shrink-0 rounded-lg transition-colors"
            aria-label="Toggle menu"
            style={{
              width: "32px",
              height: "32px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: isScrolled ? "rgba(254, 104, 9, 0.2)" : "rgba(219, 93, 13, 1)",
              border: "none",
              cursor: "pointer",
              padding: 0,
              transition: "background-color 0.3s ease-in-out"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "rgba(254, 104, 9, 1)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = isScrolled ? "rgba(254, 104, 9, 0.8)" : "rgba(219, 93, 13, 1)";
            }}
          >
            <img
              src="/assets/svg/HAM.svg"
              alt="Menu"
              style={{ width: "24px", height: "24px" }}
            />
          </button>
        )}

        {/* Menu Flotante - Mobile: cuando está abierto, Desktop: siempre visible */}
        {(isMenuOpen || isDesktop) && (
          <div
            style={{
              position: isDesktop ? "relative" : "absolute",
              top: isDesktop ? "0" : "64px",
              right: isDesktop ? "0" : "1rem",
              backgroundColor: "white",
              borderRadius: "38.5px",
              padding: "4px",
              display: "flex",
              gap: "2px",
              width: "296px",
              height: "44px",
              alignItems: "center",
              justifyContent: "space-between",
              zIndex: 10000,
              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)"
            }}
          >
            <button
              style={{
                backgroundColor: "rgba(255, 255, 255, 1)",
                color: "rgba(0, 0, 0, 1)",
                border: "none",
                borderRadius: "22px",
                width: "147px",
                height: "35px",
                fontWeight: "600",
                fontSize: "20px",
                cursor: "pointer",
                transition: "all 0.2s"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "rgba(254, 104, 9, 1)";
                e.currentTarget.style.color = "rgba(255, 255, 255, 1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 1)";
                e.currentTarget.style.color = "rgba(0, 0, 0, 1)";
              }}
            >
              Iniciar sesión
            </button>
            <button
              style={{
                backgroundColor: "rgba(255, 255, 255, 1)",
                color: "rgba(0, 0, 0, 1)",
                border: "none",
                borderRadius: "22px",
                flex: "1",
                height: "35px",
                fontWeight: "600",
                fontSize: "20px",
                cursor: "pointer",
                transition: "all 0.2s"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "rgba(254, 104, 9, 1)";
                e.currentTarget.style.color = "rgba(255, 255, 255, 1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 1)";
                e.currentTarget.style.color = "rgba(0, 0, 0, 1)";
              }}
            >
              Crear cuenta
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
