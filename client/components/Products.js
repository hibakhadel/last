import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Tag, Zap, Search } from "lucide-react";
import { products } from "../lib/products";

const e = React.createElement;

export default function Products({ limit }) {
  const [searchTerm, setSearchTerm] = useState("");

  const displayedProducts = products
    .filter((p) => p.name.toLowerCase().includes(searchTerm.toLowerCase()))
    .slice(0, limit || products.length);

  return e(
    "section",
    { id: "products", className: "py-20 bg-gray-50 overflow-hidden" },
    e(
      "div",
      { className: "container mx-auto px-4 animate-fade-in-up" },
      // Section Header
      e(
        "div",
        { className: "text-center mb-16" },
        e(
          "h2",
          { className: "text-3xl md:text-5xl font-bold text-primary mb-4" },
          limit ? "Nos Produits Vedettes" : "Tous les Produits Numériques"
        ),
        e(
          "p",
          { className: "text-gray-600 max-w-2xl mx-auto mb-10" },
          "Choisissez parmi notre sélection d'abonnements numériques premium et de logiciels à des prix imbattables."
        ),

        // Search Bar
        e(
          "div",
          { className: "max-w-md mx-auto relative" },
          e("input", {
            type: "text",
            placeholder: "Rechercher des produits...",
            className:
              "w-full px-6 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary shadow-sm transition-all",
            value: searchTerm,
            onChange: (e) => setSearchTerm(e.target.value),
          }),
          e(
            "span",
            {
              className:
                "absolute right-6 top-1/2 transform -translate-y-1/2 text-gray-400",
            },
            e(Search, { size: 20 })
          )
        )
      ),

      // Products Grid
      e(
        "div",
        { className: "grid grid-cols-1 md:grid-cols-3 gap-8" },
        displayedProducts.map((product) =>
          e(
            "div",
            {
              key: product.id,
              className:
                "bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 flex flex-col",
            },

            // Tags - above the image
            e(
              "div",
              { className: "flex flex-row gap-2 p-4" },
              e(
                "div",
                {
                  className:
                    "bg-amber-400 text-slate-900 text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1 shadow-sm",
                },
                e(Tag, { size: 10 }),
                "Promo"
              ),
              e(
                "div",
                {
                  className:
                    "bg-indigo-400 text-white text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1 shadow-sm",
                },
                e(Zap, { size: 10 }),
                "Livraison instantanée"
              )
            ),

            // Product Link Wrap (Image)
            e(
              Link,
              {
                to: `/product/${product.id}`,
                className: "h-48 overflow-hidden block",
              },
              e("img", {
                src: product.image,
                alt: product.name,
                className:
                  "w-full h-full object-cover transition-transform duration-500 hover:scale-110",
              })
            ),

            // Product Info
            e(
              "div",
              { className: "p-6 flex flex-col flex-grow" },
              e(
                Link,
                {
                  to: `/product/${product.id}`,
                  className: "hover:text-primary transition-colors",
                },
                e(
                  "h3",
                  { className: "text-xl font-bold text-slate-900 mb-2" },
                  product.name
                )
              ),
              e(
                "p",
                {
                  className: "text-slate-500 text-sm mb-4 line-clamp-2 flex-grow",
                },
                product.description
              ),
              e(
                "div",
                { className: "flex justify-between items-center" },
                e("span", { className: "text-2xl font-bold text-primary" }, product.price),
                e(
                  Link,
                  {
                    to: `/product/${product.id}`,
                    className:
                      "bg-primary hover:bg-slate-800 text-white font-medium py-2 px-5 rounded-lg transition-colors",
                  },
                  "Acheter"
                )
              )
            )
          )
        )
      ),

      // View More Button (only on home page preview)
      limit &&
      limit < products.length &&
      e(
        "div",
        { className: "text-center mt-12" },
        e(
          Link,
          {
            to: "/products",
            className:
              "inline-block bg-white border-2 border-primary text-primary hover:bg-primary hover:text-white font-bold py-2.5 px-8 rounded-lg transition-all duration-300",
          },
          "Voir Tous les Produits"
        )
      )
    )
  );
}
