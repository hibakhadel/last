import React from "react";

const e = React.createElement;

export default function NotFound() {
  return e(
    "div",
    {
      className:
        "min-h-screen flex items-center justify-center bg-gray-100 px-4",
    },
    e(
      "div",
      { className: "text-center" },
      e("h1", { className: "text-6xl font-bold text-primary mb-4" }, "404"),
      e(
        "p",
        { className: "text-xl text-gray-600 mb-8" },
        "Oops! The page you're looking for doesn't exist.",
      ),
      e(
        "a",
        {
          href: "/",
          className:
            "inline-block bg-accent hover:bg-blue-600 text-white font-bold py-3 px-8 rounded-lg transition-colors",
        },
        "Go Back Home",
      ),
    ),
  );
}
