"use client";

import React from "react";
import Link from "next/link";
import { Flavor } from "../lib/database";
import styles from "./FlavorCard.module.css";

interface FlavorCardProps {
  flavor: Flavor;
  onSelectForOrder?: (flavor: Flavor) => void;
}

export default function FlavorCard({ flavor, onSelectForOrder }: FlavorCardProps) {
  const { id, name, price, description, color, emoji, tag, isAvailable } = flavor;

  // Generate color styles dynamically
  const cardStyle = {
    "--flavor-color": color,
    "--flavor-color-light": `${color}15`, // Hex transparency
    "--flavor-color-border": `${color}35`,
  } as React.CSSProperties;

  return (
    <div className={styles.card} style={cardStyle}>
      {tag && <span className={styles.badge}>{tag}</span>}
      
      {/* Juice Liquid Effect Container */}
      <div className={styles.liquidWrapper}>
        <div className={styles.liquidBg}></div>
        <div className={styles.wave}></div>
        <div className={styles.emojiWrapper}>
          <span className={styles.emoji}>{emoji}</span>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.headerRow}>
          <h3 className={styles.name}>{name}</h3>
          <span className={styles.price}>₹{price}</span>
        </div>
        
        <p className={styles.description}>{description}</p>
        
        {/* Nutri Badges */}
        <div className={styles.nutriRow}>
          <span className={styles.nutriBadge}>🌱 100% Natural</span>
          <span className={styles.nutriBadge}>🚫 No Sugar</span>
          <span className={styles.nutriBadge}>❄️ Cold Pressed</span>
        </div>

        <div className={styles.actionRow}>
          {isAvailable ? (
            <>
              {onSelectForOrder ? (
                <button
                  onClick={() => onSelectForOrder(flavor)}
                  className={styles.primaryBtn}
                >
                  Add to Order
                </button>
              ) : (
                <Link href={`/order?flavor=${id}`} className={styles.primaryBtn}>
                  Bulk Order
                </Link>
              )}
              <Link href={`/donate?flavor=${id}`} className={styles.secondaryBtn}>
                Donate a Bottle
              </Link>
            </>
          ) : (
            <span className={styles.soldOut}>Temporarily Sold Out</span>
          )}
        </div>
      </div>
    </div>
  );
}
