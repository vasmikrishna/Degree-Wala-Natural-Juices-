"use client";

import React, { useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { createEnquiry } from "../../lib/database";
import styles from "./contact.module.css";

interface FaqItem {
  question: string;
  answer: string;
}

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  
  // Accordion active index state
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const enquiryData = {
      name,
      email,
      phone,
      subject,
      message,
    };

    try {
      await createEnquiry(enquiryData);
      setSuccess(true);
      // Reset
      setName("");
      setEmail("");
      setPhone("");
      setSubject("");
      setMessage("");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const faqs: FaqItem[] = [
    {
      question: "Are your juices 100% natural?",
      answer: "Absolutely! We do not add even a single drop of artificial colors, preservatives, chemical stabilizers, pasteurized water, or processed white sugars. Every bottle is squeezed fresh from organic farm produce.",
    },
    {
      question: "What is the shelf life of cold-pressed juices?",
      answer: "Because our juices are completely raw and untreated by pasteurization heat (to preserve critical enzymes and vitamins), they must be kept refrigerated at 2°C to 4°C. Under refrigeration, they maintain optimal freshness for 48 to 72 hours.",
    },
    {
      question: "What is the minimum quantity for a bulk order?",
      answer: "Our minimum quantity for bulk corporate bookings or home celebrations is 10 bottles. This allows us to press and chill a dedicated fresh batch specifically for your slot.",
    },
    {
      question: "How do you deliver bulk orders chilled?",
      answer: "We dispatch all bulk orders inside high-grade insulated coolers packed with food-safe ice blocks. This ensures the juice stays cold (below 4°C) right up to your glass!",
    },
    {
      question: "Do you deliver all over Nellore?",
      answer: "Yes! We cover the entire city of Nellore. For distant areas, a nominal delivery charge is calculated during phone confirmation.",
    },
  ];

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <div className={styles.page}>
      <Navbar />

      <main className={styles.main}>
        {/* Header */}
        <section className={styles.header}>
          <div className="container">
            <span className="badge">✉️ Inquiries & Help</span>
            <h1 className={styles.title}>Get in Touch with Us</h1>
            <p className={styles.subtitle}>
              Have questions about bulk ordering, event catering, shelf life, or want to collaborate? Write to our kitchen!
            </p>
          </div>
        </section>

        {/* Contact info + Form */}
        <section className="container">
          <div className={styles.grid}>
            
            {/* Info Cards Column */}
            <div className={styles.infoCol}>
              <div className={styles.infoCard}>
                <div className={styles.iconBox}>📍</div>
                <div className={styles.infoContent}>
                  <h4 className={styles.infoTitle}>Our Stall Location</h4>
                  <p className={styles.infoDesc}>
                    Opposite Unlimited Showroom, Annamayya Circle, Nellore, <br />
                    Andhra Pradesh - 524003
                  </p>
                </div>
              </div>

              <div className={styles.infoCard}>
                <div className={styles.iconBox}>💬</div>
                <div className={styles.infoContent}>
                  <h4 className={styles.infoTitle}>WhatsApp Support</h4>
                  <p className={styles.infoDesc}>
                    +91 98765 43210 <br />
                    Daily till stock lasts (Sells out in 1 hour!).
                  </p>
                </div>
              </div>

              <div className={styles.infoCard}>
                <div className={styles.iconBox}>✉️</div>
                <div className={styles.infoContent}>
                  <h4 className={styles.infoTitle}>Email Inquiries</h4>
                  <p className={styles.infoDesc}>
                    hello@degreewala.com <br />
                    We reply in less than 2 hours.
                  </p>
                </div>
              </div>

              <div className={styles.infoCard}>
                <div className={styles.iconBox}>🥤</div>
                <div className={styles.infoContent}>
                  <h4 className={styles.infoTitle}>Production Capacity</h4>
                  <p className={styles.infoDesc}>
                    Squeezing fresh batches at 150 to 200 bottles every single day!
                  </p>
                </div>
              </div>
            </div>

            {/* Form Column */}
            <div className={styles.formCard}>
              {success ? (
                <div className={styles.successOverlay}>
                  <span className={styles.successIcon}>📬</span>
                  <h3 className={styles.successTitle}>Inquiry Sent Successfully!</h3>
                  <p style={{ color: "var(--text-secondary)", fontSize: "14px", lineHeight: "1.6" }}>
                    Thank you! Your message has reached our team. We've got our juicing aprons on, but someone will call or email you shortly.
                  </p>
                  <button
                    onClick={() => setSuccess(false)}
                    className="btn-primary"
                    style={{ marginTop: "16px" }}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <>
                  <h3 className={styles.formTitle}>Send a Direct Inquiry</h3>
                  <form onSubmit={handleSubmit}>
                    <div className={styles.formGroup}>
                      <label className={styles.label}>Your Name</label>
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
                      <label className={styles.label}>Subject</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Catering for Corporate Event"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className={styles.input}
                      />
                    </div>

                    <div className={styles.formGroup}>
                      <label className={styles.label}>Message</label>
                      <textarea
                        required
                        placeholder="Detail your queries here. We would love to assist you."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className={styles.input}
                        style={{ minHeight: "100px", resize: "vertical" }}
                      />
                    </div>

                    <button type="submit" disabled={loading} className={styles.submitBtn}>
                      {loading ? "Sending..." : "Submit Inquiry"}
                    </button>
                  </form>
                </>
              )}
            </div>

          </div>

          {/* Collapsible FAQ Section */}
          <div className={styles.faqSection}>
            <h2 className={styles.faqTitle}>Frequently Asked Questions</h2>
            <div className={styles.faqGrid}>
              {faqs.map((faq, i) => {
                const isOpen = activeFaq === i;
                return (
                  <div
                    key={i}
                    className={`${styles.faqItem} ${isOpen ? styles.faqOpen : ""}`}
                  >
                    <div onClick={() => toggleFaq(i)} className={styles.faqQuestionRow}>
                      <span className={styles.faqQuestion}>{faq.question}</span>
                      <span className={styles.faqArrow}>▼</span>
                    </div>
                    {isOpen && (
                      <div className={styles.faqAnswerRow}>
                        <p>{faq.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
