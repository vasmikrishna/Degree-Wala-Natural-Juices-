"use client";

import React, { useEffect, useState } from "react";
import { Donation } from "../lib/database";
import styles from "./DonationWall.module.css";

interface DonationWallProps {
  donations: Donation[];
}

type TabType = "recent" | "most";

export default function DonationWall({ donations }: DonationWallProps) {
  const [activeTab, setActiveTab] = useState<TabType>("recent");
  const [displayList, setDisplayList] = useState<Donation[]>([]);

  useEffect(() => {
    if (activeTab === "recent") {
      // Sort by createdAt descending
      const sorted = [...donations].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      setDisplayList(sorted);
    } else {
      // Sort by quantity descending (Most Juices Leaderboard)
      const sorted = [...donations].sort((a, b) => b.quantity - a.quantity);
      setDisplayList(sorted);
    }
  }, [donations, activeTab]);

  const getRelativeTime = (isoString: string) => {
    try {
      const date = new Date(isoString);
      const now = new Date();
      const diffMs = now.getTime() - date.getTime();
      const diffMins = Math.floor(diffMs / 60000);
      const diffHours = Math.floor(diffMins / 60);
      const diffDays = Math.floor(diffHours / 24);

      if (diffMins < 1) return "Just now";
      if (diffMins < 60) return `${diffMins}m ago`;
      if (diffHours < 24) return `${diffHours}h ago`;
      return `${diffDays}d ago`;
    } catch {
      return "Recently";
    }
  };

  const getDonorTitle = (qty: number) => {
    if (qty >= 200) return "Grand Store Patron 👑";
    if (qty >= 100) return "Nellore Wala Legend 🍊";
    if (qty >= 50) return "Gold Store Backer 🍎";
    if (qty >= 20) return "Silver Store Backer 🥬";
    return "Wala Backer 🥤";
  };

  return (
    <div className={styles.wrapper}>
      {/* Header Tabs */}
      <div className={styles.header}>
        <button
          onClick={() => setActiveTab("recent")}
          className={`${styles.tabBtn} ${activeTab === "recent" ? styles.activeTab : ""}`}
        >
          <span>⏰</span> Recent Backers
        </button>
        <button
          onClick={() => setActiveTab("most")}
          className={`${styles.tabBtn} ${activeTab === "most" ? styles.activeTab : ""}`}
        >
          <span>👑</span> Top Backers
        </button>
        <span className={styles.pulse}>Live</span>
      </div>

      <div className={styles.feedContainer}>
        {displayList.length === 0 ? (
          <div className={styles.empty}>
            <p>No backing support yet. Be the first to help us launch! 🎟️</p>
          </div>
        ) : (
          <div className={styles.scrollList}>
            {displayList.map((item, index) => {
              const isTopThree = activeTab === "most" && index < 3;
              const rankEmoji = index === 0 ? "🥇" : index === 1 ? "🥈" : "🥉";
              
              let cardClass = styles.card;
              if (isTopThree) {
                if (index === 0) cardClass += ` ${styles.goldCard}`;
                else if (index === 1) cardClass += ` ${styles.silverCard}`;
                else cardClass += ` ${styles.bronzeCard}`;
              }

              return (
                <div key={item.id} className={cardClass}>
                  <div className={styles.cardHeader}>
                    {/* Rank badge for leaderboard */}
                    {activeTab === "most" && (
                      <span className={styles.rankBadge}>
                        {index < 3 ? rankEmoji : `#${index + 1}`}
                      </span>
                    )}

                    <div className={`${styles.avatar} ${isTopThree ? styles.topAvatar : ""}`}>
                      {item.isAnonymous ? "👤" : item.donorName.slice(0, 2).toUpperCase()}
                    </div>

                    <div className={styles.donorInfo}>
                      <h4 className={styles.name}>
                        {item.isAnonymous ? "Anonymous Backer" : item.donorName}
                      </h4>
                      <span className={styles.donorTitleBadge}>
                        {getDonorTitle(item.quantity)}
                      </span>
                    </div>

                    <div className={styles.quantityBadge}>
                      🎟️ {item.quantity} {item.quantity === 1 ? "Coupon" : "Coupons"}
                    </div>
                  </div>

                  <div className={styles.cardBody}>
                    <p className={styles.message}>
                      {item.message ? `"${item.message}"` : "Backed our store launch with cold-pressed juice coupons!"}
                    </p>
                    <div className={styles.metaRow}>
                      <span className={styles.flavorMeta}>
                        Flavor: <span className={styles.flavorName}>{item.flavorName}</span>
                      </span>
                      <span className={styles.time}>{getRelativeTime(item.createdAt)}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
