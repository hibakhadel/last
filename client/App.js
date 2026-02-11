import React from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import ProductsPage from "./pages/ProductsPage";
import ProductDetails from "./pages/ProductDetails";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import "./global.css";

const e = React.createElement;

function App() {
  return e(BrowserRouter, {},
    e(Routes, {},
      e(Route, { path: "/", element: e(Index) }),
      e(Route, { path: "/products", element: e(ProductsPage) }),
      e(Route, { path: "/product/:id", element: e(ProductDetails) }),
      e(Route, { path: "/contact", element: e(Contact) }),
      e(Route, { path: "*", element: e(NotFound) })
    )
  );
}

import { createRoot } from "react-dom/client";
const root = createRoot(document.getElementById("root"));
root.render(e(App));
