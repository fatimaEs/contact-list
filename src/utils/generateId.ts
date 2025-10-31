export function generateId(): string {
  if (typeof window !== "undefined" && window.crypto?.randomUUID) {
    return window.crypto.randomUUID();
  }
  // Generate 3-digit number (100-999)
  return String(Math.floor(Math.random() * 900) + 100);
}

