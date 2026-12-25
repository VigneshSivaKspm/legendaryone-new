import React from "react";
import DemoShowcase from "../components/DemoShowcase";
import { products } from "../data/products";
import { demos } from "../data/demos";

const copy = {
  path: "/products",
  section: "products",
  cross: { to: "/demo", label: `Need a website? Explore ${demos.filter((d) => !d.soon).length} website demos` },
  crumb: "Products",
  badge: "Completed Products",
  title: "Software Built to",
  titleAccent: "Run Your Business",
  subtitle: "Working ERP, CRM and AI-assisted tools for every industry. Open one and try it.",
  cta: "Tell us how your business works and we will build the software around it.",
  seoTitle: (n) => `${n} Ready Business Software Products (ERP & CRM) | Legendary One`,
  seoDescription: (n) =>
    `Explore ${n} completed, working management systems (ERP and CRM) for hospitals, schools, hotels, factories, shops and more, built by Legendary One.`,
  keywords:
    "ERP software India, hospital management software, school management software, CRM software demo, restaurant POS software, industry management systems",
};

const Products = () => <DemoShowcase items={products} copy={copy} />;

export default Products;
