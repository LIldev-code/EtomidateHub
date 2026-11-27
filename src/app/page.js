import dbConnect from "@/lib/mongodb";
import Product from "@/models/Product";
import Settings from "@/models/Settings";
import HomeClient from "@/components/HomeClient";

export const dynamic = "force-dynamic";

const description = "Learn about Etomidate Hub and find the site's information on lab verification.";

export const metadata = {
  title: "Etomidatehub — Etomidate, Etomidatestore, Premium Powder, K-Pods Vape & Liquid",
  description,
  keywords: [
    // Buying intent — general
    "buy etomidate online",
    "etomidate for sale",
    "etomidate shop online",
    "best etomidate supplier",
    "trusted etomidate vendor",
    "pharmaceutical grade etomidate",
    "research grade etomidate",

    // Powder / crystal products
    "etomidate powder buy",
    "etomidate powder for sale",
    "metomidate powder",
    "propoxate powder",
    "isopropoxate powder",
    "tiletamine powder",
    "medetomidine powder",
    "spirochlorphine R-6890",
    "etomidate concentrate",

    // Vape / K-Pods products
    "etomidate vape pods buy",
    "etomidate K-Pods",
    "etomidate vape cartridge",
    "etomidate disposable vape",
    "ketamine pods",
    "space oil",
    "buy space oil",
    "space oil pods",
    "space pods vape",
    "zombie vapes",
    "eto vapes",
    "e-cigarettes etomidate",
    "zombie cigarettes",
    "pharmaceutical vape pods",

    // Liquid products
    "etomidate liquid buy",
    "etomidate liquid solution",
    "etomidate e-liquid",
    "zombie juice",
    "liquid ketamine",
    "eto juice",
    "etomidate oil",
    "etomidate drops",

    // Vape flavours
    "etomidate flavours",
    "vape flavours raspberry",
    "vape flavours blueberry",
    "vape flavours mango",

    // Purity, testing & quality
    "etomidate 99.8% purity",
    "etomidate COA included",
    "HPLC verified etomidate",

    // CAS numbers
    "33125-97-2",
    "CAS 33125-97-2",
    "buy CAS 33125-97-2",
    "etomidate CAS number",
    "etomidate 33125-97-2",

    // Shipping & fulfillment
    "discreet etomidate shipping",
    "etomidate worldwide delivery 24h",
    "etomidate bulk discount",
  ],
  openGraph: {
    title: "Etomidatehub — Etomidate, Etomidatestore, Premium Powder, Vape & Liquid",
    description,
    url: "https://www.etomidatehub.com",
    siteName: "Etomidatehub.com",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Etomidatehub — Premium Powder, Vape & Liquid",
    description,
  },
  alternates: {
    canonical: "https://www.etomidatehub.com",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function Home() {
  let products = [];
  let siteSettings = {
    announcement: "",
    heroSubtitle: "",
    siteName: "Etomidatehub",
    tagline: "",
  };

  try {
    const conn = await dbConnect();
    if (conn) {
      const productsRaw = await Product.find({}).lean();
      products = productsRaw.map((p) => ({
        _id: p._id.toString(),
        name: p.name || "",
        slug: p.slug || "",
        price: p.price || 0,
        category: p.category || "",
        shortDescription: p.shortDescription || "",
        description: p.description || "",
        specifications: p.specifications || [],
        sizes: (p.sizes || []).map((s) => ({ label: s.label, price: s.price })),
        inStock: p.inStock ?? true,
        image: p.image || "",
      }));

      let raw = await Settings.findOne({ key: "main" }).lean();
      siteSettings = {
        announcement: raw?.announcement || "",
        heroSubtitle: raw?.heroSubtitle || "",
        siteName: raw?.siteName || "Etomidatehub",
        tagline: raw?.tagline || "",
      };
    }
  } catch (error) {
    console.error("Home page data fetch failed:", error.message);
  }

  return <HomeClient products={products} siteSettings={siteSettings} />;
}
