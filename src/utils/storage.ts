import { Contact } from "../types/contact";

const STORAGE_KEY = "contact-list-contacts";

export function loadContactsFromStorage(): Contact[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed as Contact[];
    }
    return [];
  } catch {
    return [];
  }
}

export function saveContactsToStorage(contacts: Contact[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
  } catch {
    throw new Error("Coud not save contacts to storage");
  }
}

