import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string | Date): string {
  const d = new Date(date);
  return d.toLocaleDateString("en-UG", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function formatDateTime(date: string | Date): string {
  const d = new Date(date);
  return d.toLocaleString("en-UG", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatCurrency(amount: number, currency = "UGX"): string {
  return new Intl.NumberFormat("en-UG", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
  }).format(amount);
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase()
    .substring(0, 2);
}

export function calculateGrade(
  score: number,
  examLevel: "ple" | "uce" | "uace"
): string {
  if (examLevel === "ple") {
    if (score >= 90) return "D1";
    if (score >= 80) return "D2";
    if (score >= 70) return "C3";
    if (score >= 60) return "C4";
    if (score >= 50) return "C5";
    if (score >= 40) return "C6";
    if (score >= 30) return "P7";
    return "P8";
  } else if (examLevel === "uce") {
    if (score >= 80) return "D1";
    if (score >= 75) return "D2";
    if (score >= 70) return "C3";
    if (score >= 65) return "C4";
    if (score >= 60) return "C5";
    if (score >= 55) return "C6";
    if (score >= 50) return "P7";
    if (score >= 45) return "P8";
    return "F9";
  } else {
    // uace
    if (score >= 80) return "A";
    if (score >= 75) return "B";
    if (score >= 70) return "C";
    if (score >= 60) return "D";
    if (score >= 50) return "E";
    return "O";
  }
}

export function calculatePoints(
  grade: string,
  examLevel: "ple" | "uce" | "uace"
): number {
  if (examLevel === "ple") {
    switch (grade) {
      case "D1":
        return 1;
      case "D2":
        return 2;
      case "C3":
        return 3;
      case "C4":
        return 4;
      case "C5":
        return 5;
      case "C6":
        return 6;
      case "P7":
        return 7;
      case "P8":
        return 8;
      default:
        return 9;
    }
  } else if (examLevel === "uce") {
    switch (grade) {
      case "D1":
        return 1;
      case "D2":
        return 2;
      case "C3":
        return 3;
      case "C4":
        return 4;
      case "C5":
        return 5;
      case "C6":
        return 6;
      case "P7":
        return 7;
      case "P8":
        return 8;
      default:
        return 9;
    }
  } else {
    // uace
    switch (grade) {
      case "A":
        return 6;
      case "B":
        return 5;
      case "C":
        return 4;
      case "D":
        return 3;
      case "E":
        return 2;
      default:
        return 1;
    }
  }
}
