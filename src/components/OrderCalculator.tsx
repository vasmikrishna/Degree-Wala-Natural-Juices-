"use client";

import React, { useState, useEffect } from "react";
import { Flavor, SEED_FLAVORS } from "../lib/database";
import styles from "./OrderCalculator.module.css";

interface OrderCalculatorProps {
  initialFlavorId?: string;
  onItemsChange: (items: { [flavorId: string]: number }, totalBottles: number, totalAmount: number) => void;
}

export default function OrderCalculator({ initialFlavorId, onItemsChange }: OrderCalculatorProps) {
  const [flavors, setFlavors] = useState<Flavor[]>([]);
  const [quantities, setQuantities] = useState<{ [flavorId: string]: number }>({});

  useEffect(() => {
    setFlavors(SEED_FLAVORS);
    
    // Initialize quantities
    const initialQuantities: { [flavorId: string]: number } = {};
    SEED_FLAVORS.forEach((f) => {
      initialQuantities[f.id] = f.id === initialFlavorId ? 10 : 0; // Default to 10 for initial selection since it's a bulk order
    });
    setQuantities(initialQuantities);
  }, [initialFlavorId]);

  // Recalculate totals whenever quantities change
  useEffect(() => {
    let totalBottles = 0;
    let totalAmount = 0;

    Object.keys(quantities).forEach((flavorId) => {
      const qty = quantities[flavorId] || 0;
      const flavor = flavors.find((f) => f.id === flavorId);
      if (flavor && qty > 0) {
        totalBottles += qty;
        totalAmount += qty * flavor.price;
      }
    });

    // Apply Bulk Discount (e.g. 10% off for 30+ bottles, 15% off for 50+ bottles)
    let discount = 0;
    if (totalBottles >= 50) {
      discount = totalAmount * 0.15;
    } else if (totalBottles >= 30) {
      discount = totalAmount * 0.1;
    }

    const finalAmount = totalAmount - discount;
    onItemsChange(quantities, totalBottles, finalAmount);
  }, [quantities, flavors]);

  const updateQuantity = (flavorId: string, value: number) => {
    const newVal = Math.max(0, value);
    setQuantities((prev) => ({
      ...prev,
      [flavorId]: newVal,
    }));
  };

  const increment = (flavorId: string) => {
    setQuantities((prev) => ({
      ...prev,
      [flavorId]: (prev[flavorId] || 0) + 1,
    }));
  };

  const decrement = (flavorId: string) => {
    setQuantities((prev) => ({
      ...prev,
      [flavorId]: Math.max(0, (prev[flavorId] || 0) - 1),
    }));
  };

  const totalBottlesCount = Object.values(quantities).reduce((a, b) => a + b, 0);
  const rawSubtotal = Object.keys(quantities).reduce((sum, flavorId) => {
    const qty = quantities[flavorId] || 0;
    const flavor = flavors.find((f) => f.id === flavorId);
    return sum + (flavor ? qty * flavor.price : 0);
  }, 0);

  const activeDiscountRate = totalBottlesCount >= 50 ? 15 : totalBottlesCount >= 30 ? 10 : 0;
  const activeDiscountVal = (rawSubtotal * activeDiscountRate) / 100;
  const finalAmountCalculated = rawSubtotal - activeDiscountVal;

  return (
    <div className={styles.wrapper}>
      <h3 className={styles.title}>1. Customise Your Bulk Box</h3>
      <p className={styles.subtitle}>Choose your flavors. Minimum order is 10 bottles total.</p>

      <div className={styles.flavorList}>
        {flavors.map((flavor) => {
          const qty = quantities[flavor.id] || 0;
          return (
            <div key={flavor.id} className={styles.row}>
              <div className={styles.flavorMeta}>
                <span className={styles.emoji}>{flavor.emoji}</span>
                <div>
                  <h4 className={styles.flavorName}>{flavor.name}</h4>
                  <span className={styles.flavorPrice}>₹{flavor.price} / bottle</span>
                </div>
              </div>

              <div className={styles.controls}>
                <button
                  type="button"
                  onClick={() => decrement(flavor.id)}
                  className={styles.btnMinus}
                  disabled={qty === 0}
                >
                  -
                </button>
                <input
                  type="number"
                  min="0"
                  value={qty}
                  onChange={(e) => updateQuantity(flavor.id, parseInt(e.target.value) || 0)}
                  className={styles.input}
                />
                <button
                  type="button"
                  onClick={() => increment(flavor.id)}
                  className={styles.btnPlus}
                >
                  +
                </button>
              </div>

              <div className={styles.itemTotal}>
                ₹{qty * flavor.price}
              </div>
            </div>
          );
        })}
      </div>

      <div className={styles.summaryBox}>
        <div className={styles.summaryRow}>
          <span>Total Bottles:</span>
          <span className={totalBottlesCount >= 10 ? styles.successText : styles.warnText}>
            {totalBottlesCount} / 10 min
          </span>
        </div>
        <div className={styles.summaryRow}>
          <span>Subtotal:</span>
          <span>₹{rawSubtotal}</span>
        </div>
        {activeDiscountRate > 0 && (
          <div className={styles.summaryRowDiscount}>
            <span>Bulk Discount ({activeDiscountRate}%):</span>
            <span>- ₹{activeDiscountVal}</span>
          </div>
        )}
        <div className={styles.totalRow}>
          <span>Estimated Total:</span>
          <span className={styles.totalVal}>₹{finalAmountCalculated}</span>
        </div>

        {totalBottlesCount < 10 && (
          <div className={styles.warnBanner}>
            ⚠️ Please add at least {10 - totalBottlesCount} more bottle(s) to meet the minimum bulk order limit.
          </div>
        )}
      </div>
    </div>
  );
}
