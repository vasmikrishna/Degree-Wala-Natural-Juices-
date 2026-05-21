"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import DonationWall from "../../components/DonationWall";
import {
  Flavor,
  Donation,
  SiteStats,
  SEED_FLAVORS,
  getDonations,
  createDonation,
  getStats,
} from "../../lib/database";
import styles from "./donate.module.css";

function DonateFormContent() {
  const searchParams = useSearchParams();
  const initialFlavorId = searchParams.get("flavor") || "watermelon-juice";
  const urlQty = parseInt(searchParams.get("qty") || "5");

  const [flavors, setFlavors] = useState<Flavor[]>([]);
  const [donations, setDonations] = useState<Donation[]>([]);
  const [selectedFlavor, setSelectedFlavor] = useState<Flavor | null>(null);
  const [stats, setStats] = useState<SiteStats | null>(null);
  
  const [quantity, setQuantity] = useState<number>(urlQty);
  const [customQty, setCustomQty] = useState<string>("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(false);

  const [loading, setLoading] = useState(false);
  const [submittedDonation, setSubmittedDonation] = useState<Donation | null>(null);

  useEffect(() => {
    setFlavors(SEED_FLAVORS);
    const initialFlavor = SEED_FLAVORS.find((f) => f.id === initialFlavorId) || SEED_FLAVORS[0];
    setSelectedFlavor(initialFlavor);

    // Sync quantity if URL changes
    const qtyParam = searchParams.get("qty");
    if (qtyParam) {
      const parsed = parseInt(qtyParam);
      if (!isNaN(parsed) && parsed > 0) {
        setQuantity(parsed);
      }
    }

    async function loadDonations() {
      const data = await getDonations();
      setDonations(data);
    }

    async function loadStats() {
      const currentStats = await getStats();
      setStats(currentStats);
    }

    loadDonations();
    loadStats();
  }, [initialFlavorId, searchParams]);

  const handleQtyPreset = (qty: number) => {
    setQuantity(qty);
    setCustomQty("");
  };

  const handleCustomQty = (val: string) => {
    setCustomQty(val);
    const parsed = parseInt(val) || 0;
    setQuantity(Math.max(1, parsed));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedFlavor) return;

    setLoading(true);

    const amountPaid = quantity * selectedFlavor.price;

    const donationData = {
      donorName: isAnonymous ? "Anonymous Backer" : name,
      email,
      phone,
      flavorId: selectedFlavor.id,
      flavorName: selectedFlavor.name,
      quantity,
      amountPaid,
      message,
      isAnonymous,
    };

    try {
      const created = await createDonation(donationData);
      setSubmittedDonation(created);
      
      // Update local feed list dynamically immediately
      setDonations((prev) => [created, ...prev]);

      // Update local stats so progress bar updates immediately
      setStats((prev) => {
        if (!prev) return null;
        return {
          ...prev,
          totalDonations: prev.totalDonations + quantity,
          totalDonors: prev.totalDonors + 1,
          totalBottlesSold: prev.totalBottlesSold + quantity,
          totalRevenue: prev.totalRevenue + amountPaid,
        };
      });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const qtyPresets = [1, 5, 10, 25, 50];
  const totalPrice = selectedFlavor ? quantity * selectedFlavor.price : 0;

  // Stacking visual bottles
  const getBottlesVisual = () => {
    const emojis = [];
    const emoji = selectedFlavor?.emoji || "🥤";
    const cap = Math.min(quantity, 80); // Cap emojis count to prevent layout crash
    for (let i = 0; i < cap; i++) {
      emojis.push(
        <span key={i} className={styles.bottleVisual}>
          {emoji}
        </span>
      );
    }
    return emojis;
  };

  if (submittedDonation) {
    return (
      <div className={styles.successCard}>
        <span className={styles.successIcon}>🎟️</span>
        <h2 className={styles.successTitle}>Founding Backer Registered!</h2>
        <p className={styles.successDesc}>
          Wow, <strong>{submittedDonation.donorName}</strong>! You are amazing! You just backed our store launch with <strong>{submittedDonation.quantity} juice coupons</strong> of {submittedDonation.flavorName}. You will receive your digital coupon vouchers via Email/WhatsApp to redeem at the counter on opening day near Annamayya Circle!
        </p>

        <div className={styles.paymentBox}>
          <p style={{ fontSize: "14px", fontWeight: "600", color: "var(--text-secondary)" }}>
            Please scan this simulated QR code or pay via UPI to complete your backing support:
          </p>
          <div className={styles.qrPlaceholder}>
            {/* Direct Vector SVG for a beautiful dummy QR code */}
            <svg width="100" height="100" viewBox="0 0 100 100" style={{ opacity: 0.85 }}>
              <rect width="100" height="100" fill="none" />
              <path d="M5,5 h20 v20 h-20 z M10,10 h10 v10 h-10 z" fill="#1a1a2e" />
              <path d="M75,5 h20 v20 h-20 z M80,10 h10 v10 h-10 z" fill="#1a1a2e" />
              <path d="M5,75 h20 v20 h-20 z M10,80 h10 v10 h-10 z" fill="#1a1a2e" />
              <path d="M40,5 h10 v10 h-10 z M55,5 h10 v10 h-10 z M40,20 h5 v10 h-5 z M50,15 h10 v5 h-10 z" fill="#1a1a2e" />
              <path d="M5,40 h15 v5 h-15 z M25,45 h10 v10 h-10 z M5,60 h10 v5 h-10 z" fill="#1a1a2e" />
              <path d="M45,45 h20 v10 h-20 z M55,35 h15 v5 h-15 z M45,65 h5 v15 h-5 z M60,60 h10 v10 h-10 z" fill="#1a1a2e" />
              <path d="M75,40 h10 v20 h-10 z M90,50 h5 v25 h-5 z M80,80 h15 v5 h-15 z" fill="#1a1a2e" />
            </svg>
          </div>
          <span className={styles.upiId}>upi://pay?pa=degreewala@ybl&am={totalPrice}</span>
          <p style={{ fontSize: "12px", color: "var(--text-muted)", fontStyle: "italic" }}>
            Total support value: <strong>₹{totalPrice}</strong>
          </p>
        </div>

        <button
          onClick={() => {
            setSubmittedDonation(null);
            setName("");
            setEmail("");
            setPhone("");
            setMessage("");
            setQuantity(5);
            setCustomQty("");
          }}
          className={styles.doneBtn}
        >
          Return to Campaign
        </button>
      </div>
    );
  }

  return (
    <div className="container">
      {/* Giant Progress Bar Dashboard (Team Trees Style) */}
      <div className={styles.progressDashboard}>
        <span className={styles.dashboardBadge}>📊 Live Store Launch Campaign Board</span>
        
        <div className={styles.dashboardStatsGrid}>
          <div className={styles.dashboardStatCard}>
            <span className={styles.dashboardStatIcon}>🥤</span>
            <div className={styles.dashboardStatInfo}>
              <span className={styles.dashboardStatVal}>
                {stats ? stats.totalDonations.toLocaleString() : "4,520"}
              </span>
              <span className={styles.dashboardStatLabel}>Juices Funded (Coupons)</span>
            </div>
          </div>

          <div className={styles.dashboardStatCard}>
            <span className={styles.dashboardStatIcon}>🎯</span>
            <div className={styles.dashboardStatInfo}>
              <span className={styles.dashboardStatVal}>10,000</span>
              <span className={styles.dashboardStatLabel}>Launch Goal (Juices)</span>
            </div>
          </div>

          <div className={styles.dashboardStatCard}>
            <span className={styles.dashboardStatIcon}>🎟️</span>
            <div className={styles.dashboardStatInfo}>
              <span className={styles.dashboardStatVal}>
                {stats ? stats.totalDonors.toLocaleString() : "42"}
              </span>
              <span className={styles.dashboardStatLabel}>Store Backers</span>
            </div>
          </div>

          <div className={styles.dashboardStatCard}>
            <span className={styles.dashboardStatIcon}>⚡</span>
            <div className={styles.dashboardStatInfo}>
              <span className={styles.dashboardStatVal}>
                {stats ? Math.min(100, Math.round((stats.totalDonations / 10000) * 100)) : "45"}%
              </span>
              <span className={styles.dashboardStatLabel}>Goal Achieved</span>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className={styles.progressSection}>
          <div className={styles.progressBarWrapper}>
            <div 
              className={styles.progressBarFill} 
              style={{ 
                width: `${stats ? Math.min(100, Math.round((stats.totalDonations / 10000) * 100)) : 45}%` 
              }}
            >
              <div className={styles.progressBarGlow}></div>
              <div className={styles.progressBarBubbles}></div>
            </div>
          </div>
          <div className={styles.progressFooter}>
            <span className={styles.progressAlert}>🔥 Support a student-led launch! Watch the backing grow live!</span>
            <span className={styles.progressRemaining}>
              {stats ? (10000 - stats.totalDonations).toLocaleString() : "5,480"} juices left to fund
            </span>
          </div>
        </div>
      </div>

      <div className={styles.grid}>
        {/* Selection Column */}
        <div className={styles.card}>
        <h3 className={styles.formTitle}>Back Our Store Launch</h3>
        <form onSubmit={handleSubmit}>
          
          {/* Step 1: Select Flavor */}
          <div className={styles.stepBox}>
            <h4 className={styles.stepTitle}>
              <span className={styles.stepNumber}>1</span> Select Juice Flavor
            </h4>
            <div className={styles.flavorSwatches}>
              {flavors.map((f) => {
                const isSelected = selectedFlavor?.id === f.id;
                const swatchStyle = {
                  borderColor: isSelected ? f.color : "var(--border)",
                  background: isSelected ? `${f.color}15` : "var(--bg-primary)",
                  color: isSelected ? f.color : "var(--text-secondary)",
                };
                return (
                  <button
                    type="button"
                    key={f.id}
                    onClick={() => setSelectedFlavor(f)}
                    style={swatchStyle}
                    className={styles.swatchBtn}
                  >
                    <span>{f.emoji}</span> {f.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Choose Qty */}
          <div className={styles.stepBox}>
            <h4 className={styles.stepTitle}>
              <span className={styles.stepNumber}>2</span> Choose Backing Tier & Quantity
            </h4>
            <div className={styles.qtyPresets}>
              {qtyPresets.map((preset) => (
                <button
                  type="button"
                  key={preset}
                  onClick={() => handleQtyPreset(preset)}
                  className={`${styles.qtyBtn} ${
                    quantity === preset && !customQty ? styles.activeQtyBtn : ""
                  }`}
                >
                  {preset} {preset === 1 ? "Coupon" : "Coupons"}
                </button>
              ))}
            </div>

            <div className={styles.formGroup} style={{ marginBottom: "16px" }}>
              <input
                type="number"
                min="1"
                placeholder="Or enter custom coupon quantity..."
                value={customQty}
                onChange={(e) => handleCustomQty(e.target.value)}
                className={styles.input}
                style={{ maxWidth: "240px" }}
              />
            </div>

            {/* Stacking Visual */}
            <div className={styles.visualContainer}>
              {getBottlesVisual()}
            </div>
          </div>

          {/* Step 3: Backer Info */}
          <div className={styles.stepBox} style={{ marginBottom: "10px" }}>
            <h4 className={styles.stepTitle}>
              <span className={styles.stepNumber}>3</span> Backer Details
            </h4>
            
            <div className={styles.formGroup}>
              <label className={styles.label}>Your Name</label>
              <input
                type="text"
                required={!isAnonymous}
                disabled={isAnonymous}
                placeholder={isAnonymous ? "Anonymous Backer" : "e.g. Ananya Sharma"}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={styles.input}
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Email Address</label>
              <input
                type="email"
                required={!isAnonymous}
                placeholder="e.g. ananya@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={styles.input}
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Phone Number (Optional)</label>
              <input
                type="tel"
                placeholder="e.g. +91 98765 43210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={styles.input}
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Your Encouraging Message</label>
              <textarea
                placeholder="e.g. Super excited for the store launch near Annamayya Circle! All the best, Bharath!"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className={styles.textarea}
              />
            </div>

            <div className={styles.checkboxGroup}>
              <input
                type="checkbox"
                id="anonymous"
                checked={isAnonymous}
                onChange={(e) => setIsAnonymous(e.target.checked)}
                className={styles.checkbox}
              />
              <label htmlFor="anonymous" className={styles.checkboxLabel}>
                Back anonymously (hide my name from public feed)
              </label>
            </div>
          </div>

          {/* Pricing Block */}
          <div className={styles.priceBlock}>
            <div className={styles.priceLabel}>
              Total Support Amount (₹{selectedFlavor?.price || 0} x {quantity}):
            </div>
            <div className={styles.priceVal}>₹{totalPrice}</div>
          </div>

          <button type="submit" disabled={loading} className={styles.submitBtn}>
            {loading ? "Registering..." : "Complete Store Backing & Claim Coupons 🎟️"}
          </button>
        </form>
      </div>

      {/* Ticker Wall Column */}
      <DonationWall donations={donations} />
    </div>
  </div>
  );
}

export default function DonatePage() {
  return (
    <div className={styles.page}>
      <Navbar />

      <main className={styles.main}>
        <section className={styles.header}>
          <span className="badge">🎟️ Store Launch Backing</span>
          <h1 className={styles.title}>Back Our Store Launch & Get Coupons</h1>
          <p className={styles.subtitle}>
            Help us launch our physical juice storefront near Annamayya Circle, Nellore! Back our growth today and secure digital coupon vouchers redeemable at the counter on opening day!
          </p>
        </section>

        <Suspense fallback={
          <div className="container" style={{ textAlign: "center", padding: "100px" }}>
            <div style={{ fontSize: "20px", fontWeight: "600", color: "var(--text-secondary)" }}>
              Loading Store Launch campaign...
            </div>
          </div>
        }>
          <DonateFormContent />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
