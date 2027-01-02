import React from "react";
import DemoShowcase from "../components/DemoShowcase";
import { demos } from "../data/demos";
import { products } from "../data/products";

const copy = {
  path: "/demo",
  section: "websites",
  cross: { to: "/products", label: `Need software too? Explore ${products.filter((d) => !d.soon).length} ready products` },
  crumb: "Website",
  badge: "Live Websites",
  title: "See Your Website",
  titleAccent: "Before We Build It",
  subtitle: "Pick your industry and open a working demo. We make it yours.",
  cta: "Tell us about your business and we will design a website around it.",
  seoTitle: (n) => `${n} Live Website Demos by Industry | Legendary One`,
  seoDescription: (n) =>
    `Explore ${n} live website demos for hospitals, schools, hotels, real estate, restaurants, manufacturers and more. Pick your industry and get a website like it from Legendary One.`,
  keywords:
    "website demos, industry website templates India, hospital website demo, school website demo, restaurant website demo, real estate website demo",
};

const Demo = () => <DemoShowcase items={demos} copy={copy} />;

export default Demo;
