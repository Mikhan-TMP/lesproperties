"use client";

import { useEffect, useState } from "react";

function wasAddedWithinLast15Days(createdAt: string) {
  const [year, month, day] = createdAt.split("-").map(Number);
  const createdDate = new Date(year, month - 1, day);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const cutoff = new Date(today);
  cutoff.setDate(cutoff.getDate() - 15);

  return createdDate >= cutoff && createdDate <= today;
}

export function JustAddedBadge({ createdAt }: { createdAt: string }) {
  const [isRecent, setIsRecent] = useState(false);

  useEffect(() => {
    setIsRecent(wasAddedWithinLast15Days(createdAt));
  }, [createdAt]);

  return isRecent ? <span className="new-badge">JUST ADDED</span> : null;
}
