"use client";

import React, { useState, useEffect } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import FlavorCard from "../../components/FlavorCard";
import { Flavor, getFlavors } from "../../lib/database";
import styles from "./flavors.module.css";

type FilterType = "all" | "fruits" | "milks" | "no-sugar";

export default function FlavorsPage() {
  const [allFlavors, setAllFlavors] = useState<Flavor[]>([]);
  const [filteredFlavors, setFilteredFlavors] = useState<Flavor[]>([]);
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");

  useEffect(() => {
    async function loadFlavors() {
      const data = await getFlavors();
      setAllFlavors(data);
      setFilteredFlavors(data);
    }
    loadFlavors();
  }, []);

  const handleFilterChange = (filter: FilterType) => {
    setActiveFilter(filter);
    
    if (filter === "all") {
      setFilteredFlavors(allFlavors);
      return;
    }

    const filtered = allFlavors.filter((flavor) => {
      if (filter === "fruits") {
        return ["watermelon-juice", "mango-juice", "grapes-juice"].includes(flavor.id);
      }
      if (filter === "milks") {
        return ["badam-milk"].includes(flavor.id);
      }
      if (filter === "no-sugar") {
        return ["watermelon-juice", "mango-juice", "grapes-juice"].includes(flavor.id);
      }
      return true;
    });
    
    setFilteredFlavors(filtered);
  };

  const filterTabs: { label: string; value: FilterType }[] = [
    { label: "All Beverages 🌈", value: "all" },
    { label: "100% Pure Fruit 🍉", value: "fruits" },
    { label: "Saffron Milks 🥛", value: "milks" },
    { label: "Zero Added Sugar 🌿", value: "no-sugar" },
  ];

  return (
    <div className={styles.page}>
      <Navbar />

      <main className={styles.main}>
        {/* Header */}
        <section className={styles.header}>
          <div className="container">
            <span className="badge">🍹 Liquid Swatches</span>
            <h1 className={styles.title}>Explore Our Flavor Catalog</h1>
            <p className={styles.subtitle}>
              Every bottle is a micro-batch of pure fruit extract. No pasteurisation, zero dilution, and absolute health benefits.
            </p>
          </div>
        </section>

        {/* Catalog */}
        <section className="container">
          {/* Filters */}
          <div className={styles.filterRow}>
            {filterTabs.map((tab) => (
              <button
                key={tab.value}
                onClick={() => handleFilterChange(tab.value)}
                className={`${styles.filterBtn} ${
                  activeFilter === tab.value ? styles.activeFilterBtn : ""
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className={styles.grid}>
            {filteredFlavors.map((flavor) => (
              <FlavorCard key={flavor.id} flavor={flavor} />
            ))}
          </div>

          {/* Callout */}
          <div className={styles.callout}>
            <span style={{ fontSize: "40px" }}>📦</span>
            <h2 className={styles.calloutTitle}>Hosting a corporate meet or a home event?</h2>
            <p className={styles.calloutDesc}>
              Our bulk boxes make the perfect premium, guilt-free treat for your guests. Customise your box with your favourite flavors, and get up to 15% off on bulk quantities.
            </p>
            <a href="/order" className="btn-primary">
              Build Your Bulk Box
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
