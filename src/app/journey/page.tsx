"use client";

import React, { useState, useEffect } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { Milestone, getMilestones, getStats } from "../../lib/database";
import styles from "./journey.module.css";

export default function JourneyPage() {
  const [milestones, setMilestones] = useState<Milestone[]>([]);
  const [days, setDays] = useState(20);

  // Form states
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [metric, setMetric] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function loadData() {
      const data = await getMilestones();
      setMilestones(data);

      const stats = await getStats();
      if (stats) {
        setDays(stats.daysSinceLaunch);
      }
    }
    loadData();
  }, []);

  const handleAddMilestone = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const newMilestone: Milestone = {
      id: `mil-${Math.random().toString(36).substr(2, 9)}`,
      date: date || new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }),
      title,
      description,
      metric: metric || undefined,
    };

    // Simulate saving to DB
    setTimeout(() => {
      // Prepend or Append chronologically (let's append to existing, or prepend if sorting descending)
      setMilestones((prev) => [...prev, newMilestone]);
      
      // Save to localStorage so it persists
      const stored = localStorage.getItem("dv_milestones");
      const current = stored ? JSON.parse(stored) : milestones;
      localStorage.setItem("dv_milestones", JSON.stringify([...current, newMilestone]));

      // Reset
      setTitle("");
      setDate("");
      setMetric("");
      setDescription("");
      setLoading(false);
    }, 600);
  };

  return (
    <div className={styles.page}>
      <Navbar />

      <main className={styles.main}>
        {/* Header */}
        <section className={styles.header}>
          <div className="container">
            <span className="badge">📈 Chronicling Progress</span>
            <h1 className={styles.title}>Our Startup Journey</h1>
            <p className={styles.subtitle}>
              From day one at our street stall near Annamayya Circle to building a healthy community, see how Degree Wala continues to grow day after day.
            </p>
          </div>
        </section>

        {/* Timeline */}
        <section className="container">
          <div className={styles.timelineContainer}>
            <div className={styles.timelineLine}></div>
            {milestones.map((m) => (
              <div key={m.id} className={styles.timelineItem}>
                <div className={styles.timelineNode}></div>
                <div className={styles.timelineCard}>
                  <div className={styles.cardHeader}>
                    <span className={styles.date}>{m.date}</span>
                    {m.metric && <span className={styles.metricBadge}>{m.metric}</span>}
                  </div>
                  <h3 className={styles.cardTitle}>{m.title}</h3>
                  <p className={styles.cardDesc}>{m.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Admin Block for live posting */}
          <div className={styles.adminBlock}>
            <h3 className={styles.adminTitle}>
              <span>📝</span> Post a Daily Milestone Update
            </h3>
            <p className={styles.adminSubtitle}>
              Are you the shop owner? Post your milestone or daily sales figures live onto the timeline immediately!
            </p>

            <form onSubmit={handleAddMilestone}>
              <div className={styles.formGrid}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Milestone Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Day 30: Crossed 3,000 sales!"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className={styles.input}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Display Date</label>
                  <input
                    type="text"
                    placeholder="e.g. May 21, 2026 (or blank for today)"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className={styles.input}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Achievement Metric (Optional)</label>
                  <input
                    type="text"
                    placeholder="e.g. 3,000 Bottles, Expansion"
                    value={metric}
                    onChange={(e) => setMetric(e.target.value)}
                    className={styles.input}
                  />
                </div>

                <div className={`${styles.formGroup} ${styles.fullRow}`}>
                  <label className={styles.label}>Description</label>
                  <textarea
                    required
                    placeholder="Provide details on what you achieved today, what flavors sold out, or how manufacturing is scaling up."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className={styles.input}
                    style={{ minHeight: "100px", resize: "vertical" }}
                  />
                </div>
              </div>

              <button type="submit" disabled={loading} className={styles.submitBtn}>
                {loading ? "Posting..." : "Publish Milestone Update"}
              </button>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
