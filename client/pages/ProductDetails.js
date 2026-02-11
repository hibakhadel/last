import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Tag, Zap, Minus, Plus, CheckCircle, ShieldCheck } from "lucide-react";
import { products } from "../lib/products";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const e = React.createElement;

export default function ProductDetails() {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const [months, setMonths] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const product = products.find((p) => p.id === parseInt(id));
  const [activeImage, setActiveImage] = useState(product?.image);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (product) {
      setActiveImage(product.image);
    }
  }, [id, product]);

  if (!product) {
    return e(
      "div",
      { className: "min-h-screen flex items-center justify-center" },
      e(
        "div",
        { className: "text-center" },
        e("h2", { className: "text-3xl font-bold mb-4" }, "Produit non trouvé"),
        e(
          Link,
          { to: "/products", className: "text-accent hover:underline" },
          "Retour aux produits"
        )
      )
    );
  }

  const getMultiplier = (m) => {
    switch (m) {
      case 1: return 1;
      case 3: return 2.8;
      case 6: return 5;
      case 12: return 9;
      default: return 1;
    }
  };

  const unitPrice = product.basePrice * getMultiplier(months);
  const totalPrice = unitPrice * quantity;

  const durations = [1, 3, 6, 12];

  const handleWhatsAppOrder = (e) => {
    if (e) e.preventDefault();
    if (!customerName || !customerEmail) {
      alert("Veuillez remplir tous les champs obligatoires.");
      return;
    }
    const phoneNumber = "212665453546";
    const message = `Bonjour! Je souhaite commander:

📌 Produit: ${product.name}
📌 Variante: ${months} mois - ${unitPrice.toFixed(0)} DH
📌 ID Produit: ${product.name.toLowerCase().replace(/\s+/g, "-")}

👤 Nom: ${customerName}
📧 Email: ${customerEmail}
📦 Quantité: ${quantity}
💰 Montant total: ${totalPrice.toFixed(0)} DH`;
      ;
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, "_blank");
  };

  return e(
    "div",
    { className: "min-h-screen bg-white" },
    e(Navbar),
    e(
      "main",
      { className: "pt-20 pb-20 animate-fade-in-up" },
      e(
        "div",
        { className: "container mx-auto px-4" },

        // Breadcrumbs
        e(
          "div",
          { className: "flex items-center space-x-2 text-sm text-gray-500 mb-8" },
          e(Link, { to: "/", className: "hover:text-primary transition-colors" }, "Accueil"),
          e("span", {}, "/"),
          e(Link, { to: "/products", className: "hover:text-primary transition-colors" }, "Produits"),
          e("span", {}, "/"),
          e("span", { className: "text-slate-900 font-medium" }, product.name)
        ),

        // Product Grid
        e(
          "div",
          { className: "grid grid-cols-1 md:grid-cols-12 gap-16 items-start" },
          // Left: Image
          e(
            "div",
            { className: "md:col-span-5 lg:col-span-5" },
            e(
              "div",
              { className: "rounded-2xl overflow-hidden shadow-xl border border-gray-100 bg-white mb-6 transition-all duration-300" },
              e("img", {
                src: activeImage || product.image,
                alt: product.name,
                className: "w-full h-[400px] object-contain bg-white p-6"
              })
              
            ),

            // Thumbnails
            product.images && product.images.length > 1 && e(
              "div",
              { className: "flex flex-wrap gap-4 mt-4" },
              product.images.map((img, idx) =>
                e("button", {
                  key: idx,
                  onClick: () => setActiveImage(img),
                  className: `w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                    activeImage === img ? "border-blue-600 ring-2 ring-blue-600/20" : "border-gray-200 hover:border-blue-300"
                  }`
                },
                  e("img", { src: img, className: "w-full h-full object-cover" })
                )
              )
            )
          ),

          // Right: Content
          e(
            "div",
            { className: "md:col-span-7 lg:col-span-7 flex flex-col" },

            // Tags Above Description
            e(
              "div",
              { className: "flex flex-wrap gap-3 mb-6" },
              e(
                "div",
                { className: "bg-amber-400 text-slate-900 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-2 shadow-sm" },
                e(Tag, { size: 14 }),
                "Promo"
              ),
              e(
                "div",
                { className: "bg-indigo-400 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-2 shadow-sm" },
                e(Zap, { size: 14 }),
                "Livraison instantanée"
              )
            ),
            // Product Name
            e("h1", { className: "text-3xl md:text-4xl font-bold text-slate-900 mb-4" }, product.name),

            

            // Price
            e("div", { className: "flex items-center space-x-3 mb-6" },
              e("span", { className: "text-2xl md:text-3xl font-bold text-primary" }, `${totalPrice.toFixed(0)} DH`),
              product.oldPrice && e("span", { className: "text-red-400 line-through text-lg" }, `${product.oldPrice} DH`)
            ),



            // Description + Stylish Features
            e("div", { className: "mb-8" },
              // Short description
              e("p", { className: "text-lg leading-relaxed mb-4 font-medium text-gray-800" }, product.description),

              // Stylish bullet list
              e("ul", { className: "space-y-4" },
                product.fullDescription
                  .split(". ")
                  .filter(Boolean)
                  .map((feature, idx) =>
                    e(
                      "li",
                      {
                        key: idx,
                        className: "flex items-start gap-3 p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:border-primary/20 transition-all group"
                      },
                      // Custom bullet icon container
                      e("div", { className: "flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center mt-0.5 group-hover:bg-primary transition-colors" },
                        e("span", { className: "text-primary text-xs font-bold group-hover:text-white transition-colors" }, "✓")
                      ),
                      e("span", { className: "text-gray-700 font-medium" }, feature.endsWith('.') ? feature : feature + '.')
                    )
                  )
              )
            ),


            // Selectors & Actions
            e(
              "div",
              { className: "mt-6 p-8 bg-gray-50 rounded-2xl border border-gray-100" },
              e(
                "div",
                { className: "flex flex-col space-y-6" },

                // Duration Selector
                e("div", {},
                  e("p", { className: "font-semibold text-gray-700 mb-4" }, "Sélectionnez la durée :"),
                  e("div", { className: "grid grid-cols-2 gap-4" },
                    durations.map((d) =>
                      e("button", {
                        key: d,
                        onClick: () => setMonths(d),
                        className: `py-6 border-2 rounded-xl transition-all font-bold flex flex-col items-center justify-center ${months === d
                          ? "border-blue-600 bg-blue-600 text-white shadow-md"
                            : "border-gray-200 hover:border-gray-300 text-gray-500 bg-white"
                          }`
                      },
                        e("span", { className: "text-xs uppercase mb-1 opacity-70" }, `${d} mois`),
                        e("span", { className: "text-xl" }, `${(product.basePrice * getMultiplier(d)).toFixed(0)} DH`)
                      )
                    )
                  )
                ),

                // Quantity Selector
                e(
                  "div",
                  { className: "flex items-center justify-between" },
                  e("span", { className: "font-semibold text-gray-700" }, "Quantité :"),
                  e("div", { className: "flex items-center border border-gray-200 rounded-lg p-1 bg-white shadow-sm" },
                    e("button", {
                      className: "w-8 h-8 flex items-center justify-center text-xl hover:bg-gray-100 rounded-md transition-colors",
                      onClick: () => setQuantity(Math.max(1, quantity - 1))
                    }, "-"),
                    e("span", { className: "w-10 text-center font-bold" }, quantity),
                    e("button", {
                      className: "w-8 h-8 flex items-center justify-center text-xl hover:bg-gray-100 rounded-md transition-colors",
                      onClick: () => setQuantity(quantity + 1)
                    }, "+")
                  )
                ),

                // Total Price
                e(
                  "div",
                  { className: "flex items-center justify-between py-4 border-t border-gray-200 mt-2" },
                  e("span", { className: "text-lg font-bold text-slate-800" }, "Total :"),
                  e("span", { className: "text-2xl font-bold text-primary" }, `${totalPrice.toFixed(0)} DH`)
                ),

                // Buttons
                e("div", { className: "flex flex-col gap-4" },
                  e(
                    "button",
                    {
                      className:
                        "w-full bg-primary hover:bg-slate-800 text-white font-bold py-4 rounded-xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-1",
                    },
                    "Acheter Maintenant"
                  ),
                  e(
                    "button",
                    {
                      onClick: () => setIsModalOpen(true),
                      className:
                        "w-full bg-[#25D366] hover:bg-[#20ba59] text-white font-bold py-4 rounded-xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2",
                    },
                    e(Zap, { size: 20, fill: "white" }),
                    "Acheter via WhatsApp"
                  )
                ),
                // Info Box (Green) - Moved below the actions box
                e("div", { className: "mt-6 bg-green-50 border border-green-200 rounded-lg p-4" },
                  e("p", { className: "text-sm text-green-800" }, "✓ Livraison instantanée après l'achat"),
                  e("p", { className: "text-sm text-green-800 mt-2" }, "✓ Paiement sécurisé garanti")
                ),
                // Bottom Icons (Trust)
                e("div", { className: "flex justify-around pt-8 mt-4 border-t border-gray-100" },
                  e("div", { className: "flex flex-col items-center gap-2" },
                    e(ShieldCheck, { size: 24, className: "text-gray-400" }),
                    e("span", { className: "text-[10px] text-gray-400 uppercase font-bold tracking-tight text-center" }, "100% Sécurisé")
                  ),
                  e("div", { className: "flex flex-col items-center gap-2" },
                    e(Zap, { size: 24, className: "text-gray-400" }),
                    e("span", { className: "text-[10px] text-gray-400 uppercase font-bold tracking-tight text-center" }, "Activation Instantanée")
                  ),
                  e("div", { className: "flex flex-col items-center gap-2" },
                    e(CheckCircle, { size: 24, className: "text-gray-400" }),
                    e("span", { className: "text-[10px] text-gray-400 uppercase font-bold tracking-tight text-center" }, "Support 24/7")
                  )
                )


                
              )
            )
          )
        )
      )
    ),
    e(Footer),

    // WhatsApp Order Modal
    isModalOpen && e(
      "div",
      {
        className: "fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm",
        onClick: () => setIsModalOpen(false)
      },
      e(
        "div",
        {
          className: "bg-[#111827] w-full max-w-md rounded-2xl overflow-hidden shadow-2xl animate-fade-in-up",
          onClick: (e) => e.stopPropagation()
        },
        e(
          "div",
          { className: "p-8" },
          e("h2", { className: "text-2xl font-bold text-white mb-6" }, "Finaliser la commande"),

          // Product Summary Box
          e(
            "div",
            { className: "bg-[#1f2937]/50 rounded-2xl p-6 mb-6 border border-gray-800" },
            e("h3", { className: "text-white text-lg font-bold mb-2" }, product.name),
            e(
              "div",
              { className: "flex flex-wrap gap-x-4 gap-y-1 mb-4" },
              e("span", { className: "text-gray-400 text-sm" }, `Plan: ${months} mois`),
              e("span", { className: "text-gray-400 text-sm" }, `Quantité: ${quantity}`)
            ),
            e("p", { className: "text-green-400 font-bold text-xl" }, `${unitPrice.toFixed(0)} DH`)
          ),

          // Form
          e(
            "form",
            { onSubmit: handleWhatsAppOrder, className: "space-y-5" },
            e(
              "div",
              {},
              e("label", { className: "block text-gray-400 text-xs uppercase tracking-wider font-bold mb-2" }, "Nom complet"),
              e("input", {
                type: "text",
                required: true,
                placeholder: "Votre nom complet",
                className: "w-full bg-[#0f172a] border border-gray-800 rounded-xl py-4 px-5 text-white focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all placeholder:text-gray-600",
                value: customerName,
                onChange: (e) => setCustomerName(e.target.value)
              })
            ),
            e(
              "div",
              {},
              e("label", { className: "block text-gray-400 text-xs uppercase tracking-wider font-bold mb-2" }, "Email"),
              e("input", {
                type: "email",
                required: true,
                placeholder: "votre@email.com",
                className: "w-full bg-[#0f172a] border border-gray-800 rounded-xl py-4 px-5 text-white focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all placeholder:text-gray-600",
                value: customerEmail,
                onChange: (e) => setCustomerEmail(e.target.value)
              })
            ),

            // Pricing
            e(
              "div",
              { className: "pt-2" },
              e(
                "div",
                { className: "flex justify-between items-end text-white" },
                e("span", { className: "text-gray-400 font-medium" }, "Montant Total"),
                e("span", { className: "text-3xl font-black text-white" }, `${totalPrice.toFixed(0)} DH`)
              )
            ),

            // Submit Button
            e(
              "button",
              {
                type: "submit",
                className: "w-full bg-[#25D366] hover:bg-[#20ba59] text-white font-bold py-4 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 mt-4"
              },
              "Commander via WhatsApp"
            ),

            e(
              "p",
              { className: "text-center text-gray-500 text-xs mt-4 leading-relaxed" },
              'En cliquant sur "Commander", vous serez redirigé vers WhatsApp pour finaliser votre achat.'
            )
          )
        )
      )
    )
  );
}
