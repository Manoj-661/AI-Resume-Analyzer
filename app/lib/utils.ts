import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merges Tailwind classes safely, letting later classes override earlier
 * conflicting ones (e.g. cn("p-2", condition && "p-4") -> "p-4" wins).
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const FILE_SIZE_UNITS = ["B", "KB", "MB", "GB", "TB"] as const;

/**
 * Converts a raw byte count into a human-readable size string,
 * e.g. formatSize(1536) -> "1.5 KB"
 */
export function formatSize(bytes: number): string {
  if (!bytes || bytes <= 0) return "0 B";

  const exponent = Math.floor(Math.log(bytes) / Math.log(1024));
  const unitIndex = Math.min(exponent, FILE_SIZE_UNITS.length - 1);
  const value = bytes / Math.pow(1024, unitIndex);

  return `${value.toFixed(unitIndex === 0 ? 0 : 1)} ${FILE_SIZE_UNITS[unitIndex]}`;
}

/**
 * Generates a unique id for a new ledger entry.
 */
export function generateEntryId(): string {
  return crypto.randomUUID();
}

// Kept as an alias so any existing imports of `generateUUID` still work.
export const generateUUID = generateEntryId;

/**
 * Formats a date for display on a ledger entry, e.g. "29 Jul 2026".
 */
export function formatEntryDate(date: Date = new Date()): string {
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}