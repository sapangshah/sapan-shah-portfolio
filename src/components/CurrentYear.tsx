"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getClientYear = () => String(new Date().getFullYear());
const getServerYear = () => "";

/**
 * Renders the current year on the client. The server snapshot is empty so the
 * statically prerendered shell never goes stale (and Cache Components never
 * has to read the clock during prerender).
 */
export function CurrentYear() {
  const year = useSyncExternalStore(subscribe, getClientYear, getServerYear);
  return <span suppressHydrationWarning>{year}</span>;
}
