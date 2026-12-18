import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function absoluteUrl(path: string) {
  return new URL(path, "https://winrust.dev").toString();
}

export function isExternalUrl(href: string) {
  return /^https?:\/\//.test(href);
}
