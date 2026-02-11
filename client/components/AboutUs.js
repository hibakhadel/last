import React from "react";
import { 
  Zap, 
  ShieldCheck, 
  DollarSign, 
  Headphones, 
  Star, 
  Award
} from "lucide-react";

const e = React.createElement;

const features = [
  {
    icon: Zap,
    title: "Livraison Instantanée",
    description:
      "Obtenez vos produits numériques et les détails de votre abonnement instantanément après l'achat.",
  },
  {
    icon: ShieldCheck,
    title: "Paiements Sécurisés",
    description:
      "Nous utilisons un cryptage standard pour garantir la sécurité de vos transactions.",
  },
  {
    icon: DollarSign,
    title: "Prix Abordables",
    description: "Obtenez des services premium à une fraction du coût d'origine.",
  },
  {
    icon: Headphones,
    title: "Support 24/7",
    description:
      "Notre équipe de support dédiée est toujours prête à vous aider pour tout problème.",
  },
  {
    icon: Star,
    title: "Services de Confiance",
    description:
      "Rejoignez des milliers de clients satisfaits qui font confiance à Thedigitalstudio.",
  },
  {
    icon: Award,
    title: "Abonnements de Haute Qualité",
    description:
      "Nous ne proposons que des abonnements numériques authentiques et de haute qualité.",
  },
];

export default function AboutUs() {
  return e(
    "section",
    {
      id: "about",
      className:
        "relative py-24 bg-gradient-to-b from-white via-gray-50 to-white overflow-hidden",
    },

    // 🔵 Blur Background Shapes
    e("div", {
      className:
        "absolute top-0 left-0 w-72 h-72 bg-primary/20 rounded-full blur-3xl opacity-30",
    }),
    e("div", {
      className:
        "absolute bottom-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-30",
    }),

    e(
      "div",
      { className: "container mx-auto px-4 relative z-10" },

      // 🔹 ABOUT US HEADER
      e(
        "div",
        { className: "text-center mb-20 animate-fade-in-up" },

        e(
          "h1",
          {
            className:
              "text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight",
          },
          "À Propos de Nous",
        ),

        e("div", {
          className: "w-24 h-1 bg-primary mx-auto rounded-full",
        }),
      ),

      // 🟢 WHO WE ARE (Two Column Layout)
      e(
        "div",
        {
          className:
            "max-w-6xl mx-auto mb-32 animate-fade-in-up grid md:grid-cols-2 gap-12 items-center",
        },

        // Left Side: Text Content
        e("div", { className: "text-left" },
          e(
            "h2",
            {
              className:
                "text-3xl md:text-4xl font-bold text-primary mb-6",
            },
            "Qui Sommes-Nous",
          ),

          e(
            "p",
            {
              className:
                "text-lg md:text-xl text-gray-600 leading-relaxed mb-10",
            },
            "Thedigitalstudio propose des abonnements numériques premium et des services logiciels à des prix compétitifs, rendant les meilleurs outils numériques accessibles à tous. Notre mission est de combler le fossé entre les services numériques haut de gamme et l'accessibilité financière, en veillant à ce que chacun ait accès aux outils dont il a besoin pour réussir à l'ère numérique.",
          ),

          e("div", {
            className:
              "w-32 h-1.5 bg-primary rounded-full",
          }),
        ),

        // Right Side: Logo
        e("div", { className: "flex justify-center md:justify-end" },
          e("img", {
            src: "/logo.png",
            alt: "Thedigitalstudio Logo",
            className:
              "w-48 h-48 md:w-64 md:h-64 object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500",
          }),
        )
      ),

      // 🟣 WHY CHOOSE US
      e(
        "div",
        { className: "mb-12" },

        e(
          "h3",
          {
            className:
              "text-3xl md:text-4xl font-extrabold text-center text-primary mb-16",
          },
          "Pourquoi Nous Choisir",
        ),

        e(
          "div",
          {
            className:
              "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8",
          },

          features.map((feature, index) =>
            e(
              "div",
              {
                key: index,
                className:
                  "group p-6 rounded-2xl bg-white/70 backdrop-blur-xl border border-gray-200 shadow-lg hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.01] transition-all duration-500 animate-fade-in-up",
                style: {
                  animationDelay: `${index * 120}ms`,
                },
              },

              // 🔹 Professional Icon Box
              e(
                "div",
                {
                  className:
                    "w-12 h-12 flex items-center justify-center rounded-xl mb-5 bg-gray-100 text-primary border border-gray-200 group-hover:bg-primary group-hover:text-white transition-all duration-300",
                },
                e(feature.icon, { size: 22 }),
              ),

              e(
                "h4",
                {
                  className:
                    "text-lg font-bold text-gray-800 mb-2 group-hover:text-primary transition-colors",
                },
                feature.title,
              ),

              e(
                "p",
                { className: "text-sm text-gray-600 leading-relaxed" },
                feature.description,
              ),
            ),
          ),
        ),
      ),
    ),
  );
}
