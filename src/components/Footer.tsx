import React from "react";
import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Brand Info */}
          <div className={styles.brandCol}>
            <Link href="/" className={styles.logoWrapper}>
              <span className={styles.logoEmoji}>🌱</span>
              <span className={styles.logoText}>
                Degree <span className={styles.logoHighlight}>Wala</span>
              </span>
            </Link>
            <p className={styles.brandDesc}>
              100% natural, fresh, cold-pressed juices bottled with pure love. Elevating your health and community, one sip at a time.
            </p>
            <div className={styles.socials}>
              <a href="#" className={styles.socialLink} aria-label="Instagram">
                📸
              </a>
              <a href="#" className={styles.socialLink} aria-label="WhatsApp">
                💬
              </a>
              <a href="#" className={styles.socialLink} aria-label="YouTube">
                🎥
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className={styles.linksCol}>
            <h3 className={styles.title}>Explore</h3>
            <ul className={styles.list}>
              <li>
                <Link href="/" className={styles.link}>
                  Home
                </Link>
              </li>
              <li>
                <Link href="/flavors" className={styles.link}>
                  Our Flavors
                </Link>
              </li>
              <li>
                <Link href="/order" className={styles.link}>
                  Bulk Ordering
                </Link>
              </li>
              <li>
                <Link href="/donate" className={styles.link}>
                  Back Our Store 🎟️
                </Link>
              </li>
              <li>
                <Link href="/journey" className={styles.link}>
                  Our Journey
                </Link>
              </li>
            </ul>
          </div>

          {/* Support / Contact */}
          <div className={styles.linksCol}>
            <h3 className={styles.title}>Get in Touch</h3>
            <ul className={styles.list}>
              <li className={styles.contactItem}>
                <span className={styles.contactIcon}>📍</span>
                <span>Opposite Unlimited Showroom, Annamayya Circle, Nellore, AP, India</span>
              </li>
              <li className={styles.contactItem}>
                <span className={styles.contactIcon}>📞</span>
                <a href="tel:+919876543210" className={styles.link}>
                  +91 98765 43210
                </a>
              </li>
              <li className={styles.contactItem}>
                <span className={styles.contactIcon}>✉️</span>
                <a href="mailto:hello@degreewala.com" className={styles.link}>
                  hello@degreewala.com
                </a>
              </li>
              <li className={styles.contactItem}>
                <span className={styles.contactIcon}>⏰</span>
                <span>Daily till stocks last (Sells out in 1 hr!)</span>
              </li>
            </ul>
          </div>

          {/* Newsletter / Milestones Quick Callout */}
          <div className={styles.ctaCol}>
            <h3 className={styles.title}>Join Our Community</h3>
            <p className={styles.ctaDesc}>
              Follow our daily journey from student-led street food startup to building the healthiest brand.
            </p>
            <div className={styles.whatsappBox}>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.whatsappBtn}
              >
                <span>💬</span> Join Our WhatsApp Club
              </a>
            </div>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <p className={styles.copy}>
            &copy; {new Date().getFullYear()} Degree Wala. Created with passion for natural health.
          </p>
          <div className={styles.legalLinks}>
            <a href="#" className={styles.bottomLink}>
              Terms of Service
            </a>
            <span className={styles.divider}>•</span>
            <a href="#" className={styles.bottomLink}>
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
