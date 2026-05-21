"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FlavorCard from "../components/FlavorCard";
import StatsCounter from "../components/StatsCounter";
import {
  Flavor,
  Milestone,
  SiteStats,
  getFlavors,
  getMilestones,
  getStats,
} from "../lib/database";
import styles from "./page.module.css";

export default function Home() {
  const [flavors, setFlavors] = useState<Flavor[]>([]);
  const [milestones, setMilestones] = useState<Milestone[]>([]);
  const [stats, setStats] = useState<SiteStats | null>(null);

  useEffect(() => {
    async function loadData() {
      const allFlavors = await getFlavors();
      const allMilestones = await getMilestones();
      const currentStats = await getStats();

      // Show top 3 flavors on homepage
      setFlavors(allFlavors.slice(0, 3));
      setMilestones(allMilestones);
      setStats(currentStats);
    }
    loadData();
  }, []);

  return (
    <div className={styles.page}>
      <Navbar />

      <main className={styles.main}>
        {/* ============================
           1. HERO SECTION
           ============================ */}
        {/* ============================
           1. HERO SECTION (TEAM TREES / TEAM WATER STYLE)
           ============================ */}
        <section className={styles.hero}>
          <span className={`${styles.floatFruit} ${styles.fruit1}`}>🥭</span>
          <span className={`${styles.floatFruit} ${styles.fruit2}`}>🍊</span>
          <span className={`${styles.floatFruit} ${styles.fruit3}`}>🥬</span>
          <span className={`${styles.floatFruit} ${styles.fruit4}`}>🍉</span>

          <div className={`${styles.heroContainer} container`}>
            <div className={styles.heroContent}>
              <span className="badge">🎟️ Backer Campaign Live</span>
              <h1 className={styles.heroTitle}>
                Back Our Nellore Store & <br />
                <span className={styles.heroTitleHighlight}>Get Juice Coupons!</span>
              </h1>
              <p className={styles.heroDesc}>
                Help us launch our very first physical store near Annamayya Circle! Back our student-led startup today and receive digital juice coupons to redeem the moment our doors open!
              </p>

              {/* Progress Bar Dashboard */}
              <div className={styles.progressDashboard}>
                <div className={styles.progressMeta}>
                  <div className={styles.progressCounter}>
                    <span className={styles.primaryHighlight}>
                      {stats ? stats.totalDonations.toLocaleString() : "4,520"}
                    </span>{" "}
                    / 10,000 Juices Funded
                  </div>
                  <div className={styles.progressPercent}>
                    {stats ? Math.min(100, Math.round((stats.totalDonations / 10000) * 100)) : 45}% Goal Met
                  </div>
                </div>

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
                  <span>🎉 Help us open our physical shop doors!</span>
                  <span className={styles.remainingText}>
                    {stats ? (10000 - stats.totalDonations).toLocaleString() : "5,480"} juices left to fund
                  </span>
                </div>
              </div>

              <div className={styles.heroCtas}>
                <Link href="/donate" className="btn-primary">
                  Back Our Store & Get Coupons 🎟️
                </Link>
                <Link href="/order" className="btn-secondary">
                  Order Bulk Box 📦
                </Link>
              </div>
            </div>

            <div className={styles.heroPresetsCard}>
              <div className={styles.presetsCardHeader}>
                <h3 className={styles.presetsCardTitle}>Back Us & Get Coupons</h3>
                <p className={styles.presetsCardSubtitle}>
                  Support our upcoming physical shop. Get digital coupons redeemable the day our doors open!
                </p>
              </div>

              <div className={styles.presetGrid}>
                {/* 5 Bottles Preset */}
                <Link href="/donate?flavor=watermelon-juice&qty=5" className={styles.presetCard}>
                  <span className={styles.presetEmoji}>🍉</span>
                  <div className={styles.presetInfo}>
                    <span className={styles.presetTitle}>Tier 1: 5 Coupons</span>
                    <span className={styles.presetDesc}>Get 5 juice coupons at launch</span>
                  </div>
                  <div className={styles.presetPrice}>₹150</div>
                </Link>

                {/* 20 Bottles Preset */}
                <Link href="/donate?flavor=mango-juice&qty=20" className={styles.presetCard}>
                  <span className={styles.presetEmoji}>🥭</span>
                  <div className={styles.presetInfo}>
                    <span className={styles.presetTitle}>Tier 2: 20 Coupons</span>
                    <span className={styles.presetDesc}>Get 20 juice coupons at launch</span>
                  </div>
                  <div className={styles.presetPrice}>₹800</div>
                </Link>

                {/* 50 Bottles Preset */}
                <Link href="/donate?flavor=grapes-juice&qty=50" className={styles.presetCard}>
                  <span className={styles.presetEmoji}>🍇</span>
                  <div className={styles.presetInfo}>
                    <span className={styles.presetTitle}>Tier 3: 50 Coupons</span>
                    <span className={styles.presetDesc}>Get 50 juice coupons + custom cap</span>
                  </div>
                  <div className={styles.presetPrice}>₹2,000</div>
                </Link>

                {/* 100 Bottles Preset */}
                <Link href="/donate?flavor=badam-milk&qty=100" className={styles.presetCard}>
                  <span className={styles.presetEmoji}>🥛</span>
                  <div className={styles.presetInfo}>
                    <span className={styles.presetTitle}>Tier 4: 100 Coupons</span>
                    <span className={styles.presetDesc}>Get 100 juice coupons + Wall of Fame</span>
                  </div>
                  <div className={styles.presetPrice}>₹4,000</div>
                </Link>
              </div>

              <div className={styles.presetsCardFooter}>
                <span>💡 Direct UPI backing setup. 100% secure coupon dispatch.</span>
              </div>
            </div>
          </div>
        </section>

        {/* ============================
           2. OUR STORY
           ============================ */}
        <section className={`${styles.story} section`}>
          <div className={`${styles.storyGrid} container`}>
            <div className={styles.storyVisualWrapper}>
              <div className={styles.storyCard}>
                <span style={{ fontSize: "50px", display: "block", marginBottom: "16px" }}>🔥</span>
                <h3 style={{ fontFamily: "var(--font-headings)", fontSize: "24px", fontWeight: "800", marginBottom: "12px", color: "var(--text-primary)" }}>
                  Sells out in 1 Hour!
                </h3>
                <p style={{ fontSize: "14px", color: "var(--text-secondary)", lineHeight: "1.6" }}>
                  Our small juice stall in Nellore operates daily, but stocks are highly limited and we routinely sell out completely within just an hour of opening due to high local demand!
                </p>
                <div className={styles.storyStatsGrid}>
                  <div className={styles.storyStat}>
                    <div style={{ fontSize: "28px", fontWeight: "800", color: "var(--primary)" }}>150+</div>
                    <div className={styles.storyStatLabel}>Daily Bottles</div>
                  </div>
                  <div className={styles.storyStat}>
                    <div style={{ fontSize: "28px", fontWeight: "800", color: "var(--accent-orange)" }}>100%</div>
                    <div className={styles.storyStatLabel}>Fruit Power</div>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.storyContent}>
              <span className="badge">🍊 The Journey</span>
              <h2 className={styles.storyTitle}>From Semester Exams to 150+ Daily Bottles</h2>
              <p className={styles.storyP}>
                Degree Wala Natural Juices is a trending, student-led street food startup founded by a local college student, Bharath ("it's me bharath"). Balancing hectic semester exams with starting a business, Bharath established our stall with one clear vision: premium, 100% natural, healthy beverages served in budget-friendly, custom-branded bottles.
              </p>
              <p className={styles.storyP}>
                By capturing the raw daily business hustle via mini-vlogs on social media, the stall gained massive viral popularity. With support from students and locals, we went from a tiny project to selling 150 to 200 bottles daily in Nellore!
              </p>
              <p className={styles.storyP}>
                Located opposite the Unlimited showroom near Annamayya Circle (on the route heading towards D-Mart), we specialize in pure fruits without refined sugar. Now, we are making it easy to order bulk crates for your events and run a direct juice charity campaign.
              </p>
              <div>
                <Link href="/journey" className="btn-secondary" style={{ marginTop: "10px" }}>
                  See Our Milestones
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ============================
           3. PROCESS SECTION
           ============================ */}
        <section className={`${styles.process} section`}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <span className="badge">🥬 Quality Uncompromised</span>
              <h2 className={styles.sectionTitle}>How We Make It Perfect</h2>
              <p className={styles.sectionSubtitle}>
                No heat, no pasteurization, no delays. Purity from seed to bottle.
              </p>
            </div>

            <div className={styles.processGrid}>
              <div className={styles.processCard}>
                <span className={styles.stepNumber}>1</span>
                <span className={styles.processIcon}>🍎</span>
                <h3 className={styles.processStepName}>Ethical Sourcing</h3>
                <p className={styles.processStepDesc}>
                  We buy directly from organic local farms at fair prices. Every fruit is hand-picked.
                </p>
              </div>

              <div className={styles.processCard}>
                <span className={styles.stepNumber}>2</span>
                <span className={styles.processIcon}>🧼</span>
                <h3 className={styles.processStepName}>Triple Washing</h3>
                <p className={styles.processStepDesc}>
                  Washed in purified ozone water to clean peel residues completely without chemicals.
                </p>
              </div>

              <div className={styles.processCard}>
                <span className={styles.stepNumber}>3</span>
                <span className={styles.processIcon}>❄️</span>
                <h3 className={styles.processStepName}>Cold-Press Squeezing</h3>
                <p className={styles.processStepDesc}>
                  Hydraulic cold-press extraction preserves critical enzymes, nutrients, and natural colors.
                </p>
              </div>

              <div className={styles.processCard}>
                <span className={styles.stepNumber}>4</span>
                <span className={styles.processIcon}>🚴</span>
                <h3 className={styles.processStepName}>Express Delivery</h3>
                <p className={styles.processStepDesc}>
                  Packed in chilled boxes and dispatched within hours of pressing for maximum freshness.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ============================
           4. LIVE MILESTONE TRACKER
           ============================ */}
        <section className={`${styles.milestones} section`}>
          <div className={`${styles.milestonesGrid} container`}>
            <div>
              <span className="badge" style={{ background: "rgba(255,255,255,0.06)", color: "var(--primary)" }}>📊 Live Brand Dashboard</span>
              <h2 className={styles.storyTitle} style={{ color: "var(--text-white)", marginTop: "16px", marginBottom: "20px" }}>
                Our Progress in Real-Time
              </h2>
              <p style={{ color: "#94a3b8", lineHeight: "1.7", marginBottom: "40px" }}>
                We believe in complete transparency. We share our production volume, store fund milestones, and financial growth live. Watch our counters tick up as orders get completed!
              </p>
              
              <div className={styles.milestoneStats}>
                <div className={styles.milestoneCard}>
                  <span className={styles.mIcon}>🥤</span>
                  {stats && <StatsCounter value={stats.totalBottlesSold} />}
                  <div className={styles.mLabel}>Bottles Sold</div>
                </div>

                <div className={styles.milestoneCard}>
                  <span className={styles.mIcon}>💰</span>
                  {stats && <StatsCounter value={stats.totalRevenue} prefix="₹" />}
                  <div className={styles.mLabel}>Revenue Collected</div>
                </div>

                <div className={styles.milestoneCard}>
                  <span className={styles.mIcon}>🎟️</span>
                  {stats && <StatsCounter value={stats.totalDonations} />}
                  <div className={styles.mLabel}>Juices Funded (Coupons)</div>
                </div>

                <div className={styles.milestoneCard}>
                  <span className={styles.mIcon}>⚡</span>
                  {stats && <StatsCounter value={stats.daysSinceLaunch} suffix=" Days" />}
                  <div className={styles.mLabel}>Days Since Launch</div>
                </div>
              </div>
            </div>

            {/* Timeline Column */}
            <div className={styles.timelineColumn}>
              <h3 className={styles.timelineTitle}>Recent Milestones</h3>
              <div className={styles.miniTimeline}>
                {milestones.slice(-3).reverse().map((m) => (
                  <div key={m.id} className={styles.miniItem}>
                    <div className={styles.miniDot}></div>
                    <div className={styles.miniContent}>
                      <div className={styles.miniHeader}>
                        <h4 className={styles.miniTitleText}>{m.title}</h4>
                        <span className={styles.miniDate}>{m.date}</span>
                      </div>
                      <p className={styles.miniDesc}>{m.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: "10px" }}>
                <Link href="/journey" className="btn-secondary" style={{ border: "2px solid rgba(255,255,255,0.15)", color: "var(--text-white)" }}>
                  Browse Full Timeline
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ============================
           5. FEATURED FLAVORS
           ============================ */}
        <section className={`${styles.featuredFlavors} section`}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <span className="badge">🥭 Fresh Swatches</span>
              <h2 className={styles.sectionTitle}>Featured Flavors</h2>
              <p className={styles.sectionSubtitle}>
                Taste the pure, unadulterated goodness of real fruits. Hand-blended just for you.
              </p>
            </div>

            <div className={styles.flavorsGrid}>
              {flavors.map((flavor) => (
                <FlavorCard key={flavor.id} flavor={flavor} />
              ))}
            </div>

            <div className={styles.flavorsAction}>
              <Link href="/flavors" className="btn-primary">
                View All Flavors 🍹
              </Link>
            </div>
          </div>
        </section>

        {/* ============================
           6. TESTIMONIALS
           ============================ */}
        <section className={`${styles.testimonials} section`}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <span className="badge">⭐ Love from Socials</span>
              <h2 className={styles.sectionTitle}>What Drinkers Say</h2>
              <p className={styles.sectionSubtitle}>
                Reviews collected from our Instagram story buyers and bulk clients.
              </p>
            </div>

            <div className={styles.testimonialsGrid}>
              <div className={styles.testimonialCard}>
                <div className={styles.stars}>★★★★★</div>
                <p className={styles.tText}>
                  "Degree Wala Juices is absolutely amazing! The Seasonal Mango Juice is super creamy and sweet, but has zero added white sugar. Bharath's mini-vlogs are so inspiring, balancing college exams and squeezing juices."
                </p>
                <div className={styles.tUser}>
                  <div className={styles.tAvatar}>SK</div>
                  <div className={styles.tInfo}>
                    <span className={styles.tName}>Sandeep Kumar</span>
                    <span className={styles.tRole}>Vlog Follower & Regular</span>
                  </div>
                </div>
              </div>

              <div className={styles.testimonialCard}>
                <div className={styles.stars}>★★★★★</div>
                <p className={styles.tText}>
                  "The cold-pressed Watermelon juice is incredibly refreshing in the Nellore heat. Sells out within minutes, so this online ordering portal is a lifesaver. Backing them with 20 coupons for the upcoming store launch!"
                </p>
                <div className={styles.tUser}>
                  <div className={styles.tAvatar}>HP</div>
                  <div className={styles.tInfo}>
                    <span className={styles.tName}>Haritha P.</span>
                    <span className={styles.tRole}>Software Engineer</span>
                  </div>
                </div>
              </div>

              <div className={styles.testimonialCard}>
                <div className={styles.stars}>★★★★★</div>
                <p className={styles.tText}>
                  "Their boiled grape juice sweetened with pure honey is extremely authentic and delicious. And the Chilled Badam Milk is the perfect rich treat. Extremely clean bottles and professional service near Annamayya Circle!"
                </p>
                <div className={styles.tUser}>
                  <div className={styles.tAvatar}>VR</div>
                  <div className={styles.tInfo}>
                    <span className={styles.tName}>Venkat Rao</span>
                    <span className={styles.tRole}>Event Organizer</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================
           7. CALL TO ACTION
           ============================ */}
        <section className={`${styles.cta} section`}>
          <div className={`${styles.ctaContainer} container`}>
            <h2 className={styles.ctaTitle}>Experience Real Fruit Purity Today</h2>
            <p className={styles.ctaDesc}>
              Planning a party, a health meet, a corporate lunch, or simply want to support our physical store and secure your coupon rewards? Order our premium bulk boxes or back us today!
            </p>
            <div className={styles.ctaBtns}>
              <Link href="/order" className={styles.ctaOrangeBtn}>
                📦 Order Bulk Now
              </Link>
              <Link href="/donate" className={styles.ctaWhiteBtn}>
                🎟️ Back Our Store
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
