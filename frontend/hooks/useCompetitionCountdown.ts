"use client";

import { useEffect, useState } from "react";

export function useCompetitionCountdown() {
  const [data, setData] = useState<any>(null);
  const [countdown, setCountdown] = useState<any>(null);

  useEffect(() => {
    fetch("http://localhost:8080/competition/active")
      .then((res) => res.json())
      .then(setData);
  }, []);

  useEffect(() => {
    if (!data) return;

    const interval = setInterval(() => {
      const now = new Date();
      const start = new Date(data.startDate);
      const end = new Date(data.endDate);

      let diff = 0;
      let mode = "active";

      if (now < start) {
        diff = start.getTime() - now.getTime();
        mode = "upcoming";
      } else if (now > end) {
        setCountdown({ expired: true });
        return;
      } else {
        diff = end.getTime() - now.getTime();
        mode = "active";
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);

      setCountdown({
        days,
        hours,
        minutes,
        mode,
        expired: false,
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [data]);

  return { data, countdown };
}