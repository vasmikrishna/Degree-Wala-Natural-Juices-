"use client";

import React, { useState, useEffect, useRef } from "react";
import styles from "./StatsCounter.module.css";

interface StatsCounterProps {
  value: number;
  duration?: number; // In ms
  prefix?: string;
  suffix?: string;
}

export default function StatsCounter({
  value,
  duration = 2000,
  prefix = "",
  suffix = "",
}: StatsCounterProps) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          animateCount();
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [value]);

  const animateCount = () => {
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Easing function: easeOutQuad
      const easedProgress = progress * (2 - progress);
      const currentVal = Math.floor(easedProgress * value);
      
      setCount(currentVal);
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(value);
      }
    };
    window.requestAnimationFrame(step);
  };

  const formatNumber = (num: number) => {
    return num.toLocaleString("en-IN");
  };

  return (
    <div ref={elementRef} className={styles.counter}>
      <span className={styles.number}>
        {prefix}
        {formatNumber(count)}
        {suffix}
      </span>
    </div>
  );
}
