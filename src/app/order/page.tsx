"use client";

import React, { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import OrderCalculator from "../../components/OrderCalculator";
import { createBulkOrder, SEED_FLAVORS } from "../../lib/database";
import styles from "./order.module.css";

function OrderFormContent() {
  const searchParams = useSearchParams();
  const initialFlavorId = searchParams.get("flavor") || undefined;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");

  const [orderItems, setOrderItems] = useState<{ [flavorId: string]: number }>({});
  const [totalBottles, setTotalBottles] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);

  const [loading, setLoading] = useState(false);
  const [submittedOrder, setSubmittedOrder] = useState<any>(null);

  const handleItemsChange = (
    items: { [flavorId: string]: number },
    bottles: number,
    amount: number
  ) => {
    setOrderItems(items);
    setTotalBottles(bottles);
    setTotalAmount(amount);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (totalBottles < 10) return;

    setLoading(true);

    // Format items array for the database
    const items = Object.keys(orderItems)
      .filter((flavorId) => orderItems[flavorId] > 0)
      .map((flavorId) => {
        const flavor = SEED_FLAVORS.find((f) => f.id === flavorId);
        return {
          flavorId,
          flavorName: flavor?.name || flavorId,
          quantity: orderItems[flavorId],
          price: flavor?.price || 0,
        };
      });

    const orderData = {
      customerName: name,
      email,
      phone,
      address,
      items,
      totalBottles,
      totalAmount,
      notes,
    };

    try {
      const created = await createBulkOrder(orderData);
      setSubmittedOrder(created);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Generate WhatsApp text for direct ping link
  const getWhatsAppLink = () => {
    if (!submittedOrder) return "#";
    
    const itemsText = submittedOrder.items
      .map((i: any) => `- ${i.flavorName}: ${i.quantity} bottles`)
      .join("\n");

    const message = `Hi Degree Wala! I just placed a Bulk Order via your website!\n\n*Order ID:* ${submittedOrder.id}\n*Name:* ${submittedOrder.customerName}\n*Phone:* ${submittedOrder.phone}\n*Total Bottles:* ${submittedOrder.totalBottles}\n*Estimated Amount:* ₹${submittedOrder.totalAmount}\n\n*My Selection:*\n${itemsText}\n\n*Notes:* ${submittedOrder.notes || "None"}\n\nPlease confirm my delivery slot! 🍹`;
    
    return `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
  };

  if (submittedOrder) {
    return (
      <div className={styles.successCard}>
        <span className={styles.successIcon}>🎉</span>
        <h2 className={styles.successTitle}>Order Inquiry Received!</h2>
        <p className={styles.successDesc}>
          Thank you, <strong>{submittedOrder.customerName}</strong>! Your bulk order inquiry has been recorded. Our team will contact you in the next 15 minutes to confirm the delivery slot and process the UPI payment.
        </p>

        <div className={styles.summaryDetails}>
          <div className={styles.summaryRow}>
            <span>Order ID:</span>
            <strong>{submittedOrder.id}</strong>
          </div>
          <div className={styles.summaryRow}>
            <span>Total Quantity:</span>
            <strong>{submittedOrder.totalBottles} Bottles</strong>
          </div>
          {submittedOrder.items.map((item: any) => (
            <div key={item.flavorId} className={styles.summaryRow} style={{ paddingLeft: "16px", color: "var(--text-secondary)" }}>
              <span>{item.flavorName}:</span>
              <span>{item.quantity} x ₹{item.price}</span>
            </div>
          ))}
          <div className={styles.summaryTotalRow}>
            <span>Amount Payable:</span>
            <strong>₹{submittedOrder.totalAmount}</strong>
          </div>
        </div>

        <div className={styles.actionRow}>
          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.whatsappCta}
          >
            💬 Confirm Order on WhatsApp
          </a>
          <button
            onClick={() => setSubmittedOrder(null)}
            className="btn-secondary"
            style={{ border: "none", fontSize: "14px", marginTop: "10px" }}
          >
            Place Another Order
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`${styles.grid} container`}>
      {/* Dynamic Selector Column */}
      <OrderCalculator
        initialFlavorId={initialFlavorId}
        onItemsChange={handleItemsChange}
      />

      {/* Form Column */}
      <div className={styles.formCard}>
        <h3 className={styles.formTitle}>2. Delivery & Contact Details</h3>
        <form onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Your Full Name</label>
            <input
              type="text"
              required
              placeholder="e.g. Vikram Reddy"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={styles.input}
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Phone Number</label>
            <input
              type="tel"
              required
              placeholder="e.g. +91 98765 43210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={styles.input}
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Email Address</label>
            <input
              type="email"
              required
              placeholder="e.g. vikram@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={styles.input}
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Delivery Address</label>
            <textarea
              required
              placeholder="e.g. Flat 402, Srinivasa Agraharam, near Annamayya Circle, Nellore"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className={styles.textarea}
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Special Instructions (Optional)</label>
            <textarea
              placeholder="e.g. Please supply them extra chilled, or deliver before 11 AM."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className={styles.textarea}
            />
          </div>

          <button
            type="submit"
            disabled={totalBottles < 10 || loading}
            className={styles.submitBtn}
          >
            {loading ? "Processing..." : "Place Bulk Order Enquiry"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function OrderPage() {
  return (
    <div className={styles.page}>
      <Navbar />

      <main className={styles.main}>
        <section className={styles.header}>
          <span className="badge">📦 Bulk Booking</span>
          <h1 className={styles.title}>Place a Bulk Order</h1>
          <p className={styles.subtitle}>
            Planning a celebration, office session, or a get-together? We deliver fresh natural juices in bulk with custom cold boxing!
          </p>
        </section>

        <Suspense fallback={
          <div className="container" style={{ textAlign: "center", padding: "100px" }}>
            <div style={{ fontSize: "20px", fontWeight: "600", color: "var(--text-secondary)" }}>
              Loading Order form...
            </div>
          </div>
        }>
          <OrderFormContent />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
