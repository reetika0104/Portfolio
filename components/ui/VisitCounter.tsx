"use client";

import * as React from "react";
import { Eye } from "lucide-react";

/**
 * Displays a persistent visit count backed by the /api/visits endpoint.
 * Increments once per browser session (using sessionStorage) so refreshes
 * within the same session don't inflate the count.
 */
export function VisitCounter() {
  const [count, setCount] = React.useState<number | null>(null);

  React.useEffect(() => {
    let active = true;
    const alreadyCounted = sessionStorage.getItem("ry_visit_counted");

    const endpoint = "/api/visits";
    const options: RequestInit = alreadyCounted
      ? { method: "GET" }
      : { method: "POST" };

    fetch(endpoint, options)
      .then((r) => r.json())
      .then((data) => {
        if (!active) return;
        if (typeof data.count === "number") setCount(data.count);
        if (!alreadyCounted) sessionStorage.setItem("ry_visit_counted", "1");
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  if (count === null) return null;

  return (
    <span
      className="inline-flex items-center gap-1.5 text-sm text-ink-400"
      title="Total visits"
    >
      <Eye className="h-4 w-4" />
      {count.toLocaleString()} visits
    </span>
  );
}
