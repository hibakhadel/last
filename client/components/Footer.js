import React from "react";
import { Zap, Mail } from "lucide-react";

const e = React.createElement;

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: "Facebook", href: "#" },
    { name: "Instagram", href: "#" },
    { name: "Telegram", href: "#" },
  ];

  return e(
    "footer",
    { id: "footer", className: "bg-black text-white py-16" },

    e(
      "div",
      { className: "container mx-auto px-4" },

      e(
        "div",
        {
          className:
            "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12",
        },

        // Brand Info
        e(
          "div",
          null,
          e("img", {
            src: "/logo.png",
            alt: "Logo",
            className: "w-12 h-12 mb-4 object-contain",
          }),
          e(
            "h3",
            { className: "text-2xl font-bold mb-4 text-white" },
            "Thedigitalstudio"
          ),
          e(
            "p",
            { className: "text-gray-300 mb-6 max-w-sm" },
            "Votre source de confiance pour les abonnements numériques premium et les services logiciels. Qualité premium, prix abordables."
          )
        ),

        // Quick Links
        e(
          "div",
          null,
          e(
            "h4",
            { className: "text-lg font-bold mb-6 text-white" },
            "Liens Rapides"
          ),
          e(
            "ul",
            { className: "space-y-4" },
            [
              { name: "Accueil", href: "#" },
              { name: "Produits", href: "#products" },
              { name: "À Propos", href: "#about" },
            ].map((link) =>
              e(
                "li",
                { key: link.name },
                e(
                  "a",
                  {
                    href: link.href,
                    className:
                      "text-gray-400 hover:text-white transition-colors",
                  },
                  link.name
                )
              )
            )
          )
        ),

        // Social
        e(
          "div",
          null,
          e(
            "h4",
            { className: "text-lg font-bold mb-6 text-white" },
            "Où nous trouver"
          ),
          e(
            "ul",
            { className: "space-y-4" },
            socialLinks.map((link) =>
              e(
                "li",
                { key: link.name },
                e(
                  "a",
                  {
                    href: link.href,
                    className:
                      "text-gray-400 hover:text-white transition-colors",
                  },
                  link.name
                )
              )
            )
          )
        ),

        // Contact Info
        e(
          "div",
          null,
          e(
            "h4",
            { className: "text-lg font-bold mb-6 text-white" },
            "Contactez-nous"
          ),
          e(
            "div",
            { className: "space-y-4" },
            e(
              "p",
              { className: "text-gray-300" },
              "thedigitalstudioservices@gmail.com"
            )
          )
        )
      ),

      // Bottom Bar
      e(
        "div",
        { className: "border-t border-gray-800 pt-8 text-center" },
        e(
          "p",
          { className: "text-gray-500 text-sm" },
          `© ${currentYear} Thedigitalstudio. Tous droits réservés.`
        )
      )
    )
  );
}
