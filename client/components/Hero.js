import React from "react";

const e = React.createElement;

export default function Hero() {
  return e(
    "section",
    {
      id: "home",
      className:
        "relative min-h-screen flex items-center pt-24 overflow-hidden bg-cover bg-center bg-no-repeat",
      style: {
        backgroundImage:
          "url('https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8bGFwdG9wfGVufDB8fDB8fHww')",
      },

    },

    // Overlay (optional, can make it darker if needed)
    e("div", {
      className: "absolute inset-0 bg-black/70 z-0",
    }),

    // Container
    e(
      "div",
      {
        className:
          "max-w-7xl mx-auto px-8 relative z-10 grid md:grid-cols-2 gap-20 items-center",
      },

      // TEXT SIDE
      e(
        "div",
        {
          className:
            "text-white flex flex-col justify-center max-w-2xl animate-fade-in-up",
        },

        // Headline
        e(
          "h1",
          {
            className:
              "text-3xl md:text-5xl font-bold leading-tight mb-6",
          },
          "Abonnements Numériques ",
          e("br"),
          "Premium & Logiciels ",
          e("br"),
          "au ",
          e(
            "span",
            {
              className: "text-blue-600",
            },
            "Meilleur Prix"
          )
        ),

        // Paragraph
        e(
          "p",
          {
            className:
              "text-lg md:text-xl text-gray-300 mb-10 max-w-xl leading-relaxed",
          },
          "Accédez à Adobe, ChatGPT, Netflix, YouTube Premium et plus encore — instantanément et en toute sécurité avec un support à vie."
        ),

        // CTA Buttons
        e(
          "div",
          { className: "flex flex-wrap gap-4" },

          // Primary Button
          e(
            "a",
            {
              href: "/products",
              className:
                "bg-blue-600 text-white font-medium py-3 px-8 rounded-lg transition-all duration-300 shadow-lg hover:-translate-y-1",
            },
            "Parcourir les Produits"
          ),

          // Secondary Button
          e(
            "a",
            {
              href: "#about",
              className:
                "bg-white/5 hover:bg-white/10 border border-white/20 text-white font-medium py-3 px-8 rounded-lg transition-all duration-300",
            },
            "En Savoir Plus"
          )
        )
      ),

      // PRODUCT IMAGE
      e(
        "div",
        { className: "relative flex justify-center animate-fade-in-up delay-200" },

        // Floating Image
        e(
          "div",
          {
            className:
              "relative z-20 transform hover:scale-110 transition-transform duration-500",
          },
        ),

        // Glow
        e("div", {
          className:
            "absolute w-80 h-80 bg-primary opacity-20 blur-3xl rounded-full -z-10",
        })
      )
    )
  );
}
