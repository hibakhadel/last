import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const e = React.createElement;

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActiveLink = (href) => {
    if (href === "/") return location.pathname === "/";
    return location.hash === href || location.pathname === href;
  };

  const navLinks = [
    { name: "Accueil", href: "/", isHash: false },
    { name: "Produits", href: "/products", isHash: false },
    { name: "À Propos", href: isHome ? "#about" : "/#about", isHash: true },
    { name: "Contact", href: "/contact", isHash: false },
  ];

  const handleLinkClick = (href, isHash) => {
    setIsMobileMenuOpen(false);

    if (isHash && href.startsWith("#")) {
      const id = href.replace("#", "");
      const el = document.getElementById(id);
      if (el) {
        const yOffset = -80;
        const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: "smooth" });
      } else if (!isHome && (href === "#about" || href === "#products")) {
        // If element not found on current page and it's a home-specific hash, go home
        window.location.href = "/" + href;
      }
    } else if (!isHash) {
      window.scrollTo(0, 0);
    }
  };

  const isDark = isScrolled || !isHome;

  return e(
    "nav",
    {
      className: `fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
        ? "backdrop-blur-xl bg-white/80 shadow-lg py-3"
        : isHome
          ? "bg-transparent py-5"
          : "bg-white shadow-sm py-3"
        }`,
    },

    // Container
    e(
      "div",
      {
        className:
          "max-w-7xl mx-auto px-6 flex justify-between items-center",
      },

      // Logo / Brand
      e(
        Link,
        {
          to: "/",
          onClick: () => handleLinkClick("/", false),
          className:
            "text-2xl md:text-3xl font-extrabold tracking-tight transition-all",
        },
        e(
          "span",
          {
            className: isDark
              ? "text-blue-600"
              : "text-white",
          },
          "TheDigitalStudio"
        )
      ),

      // Desktop Links
      e(
        "div",
        { className: "hidden md:flex items-center space-x-10" },

        navLinks.map((link) =>
          link.isHash && isHome
            ? e(
              "a",
              {
                key: link.name,
                href: link.href,
                onClick: (event) => {
                  event.preventDefault();
                  handleLinkClick(link.href, true);
                },
                className: `relative font-medium transition-colors duration-300 ${isActiveLink(link.href)
                  ? "text-blue-600"
                  : isDark
                    ? "text-foreground"
                    : "text-white"
                  } hover:text-blue-600`,
              },
              link.name,
              // Underline animation
              e("span", {
                className: `absolute left-0 -bottom-1 h-[2px] bg-blue-600 transition-all duration-300 ${isActiveLink(link.href) ? "w-full" : "w-0"
                  }`,
              })
            )
            : e(
              Link,
              {
                key: link.name,
                to: link.href,
                onClick: () => handleLinkClick(link.href, link.isHash),
                className: `relative font-medium transition-colors duration-300 ${isActiveLink(link.href)
                  ? "text-blue-600"
                  : isDark
                    ? "text-foreground"
                    : "text-white"
                  } hover:text-blue-600`,
              },
              link.name,
              // Underline animation
              e("span", {
                className: `absolute left-0 -bottom-1 h-[2px] bg-blue-600 transition-all duration-300 ${isActiveLink(link.href) ? "w-full" : "w-0"
                  }`,
              })
            )
        )
      ),

      // Mobile Toggle
      e(
        "button",
        {
          className:
            "md:hidden text-2xl p-2 rounded-lg backdrop-blur-md",
          onClick: () => setIsMobileMenuOpen(!isMobileMenuOpen),
        },
        e(
          "span",
          { className: isDark ? "text-blue-600" : "text-white" },
          isMobileMenuOpen ? "✕" : "☰"
        )
      )
    ),

    // Mobile Menu
    isMobileMenuOpen &&
    e(
      "div",
      {
        className:
          "md:hidden absolute top-full left-4 right-4 mt-3 bg-white/95 backdrop-blur-xl shadow-2xl rounded-2xl py-6 px-6 flex flex-col space-y-5 border border-gray-100",
      },

      navLinks.map((link) =>
        link.isHash && isHome
          ? e(
            "a",
            {
              key: link.name,
              href: link.href,
              onClick: (event) => {
                event.preventDefault();
                setIsMobileMenuOpen(false);
                handleLinkClick(link.href, true);
              },
              className:
                "font-medium text-foreground hover:text-blue-600 transition-colors",
            },
            link.name
          )
          : e(
            Link,
            {
              key: link.name,
              to: link.href,
              onClick: () => handleLinkClick(link.href, link.isHash),
              className:
                "font-medium text-foreground hover:text-blue-600 transition-colors",
            },
            link.name
          )
      )
    )
  );
}
