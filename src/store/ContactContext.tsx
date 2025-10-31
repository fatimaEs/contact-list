"use client";

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useRef,
} from "react";
import { Contact, ContactFormData } from "../types/contact";
import { generateId } from "../utils/generateId";
import {
  loadContactsFromStorage,
  saveContactsToStorage,
} from "../utils/storage";

interface ContactContextType {
  contacts: Contact[];
  addContact: (contact: ContactFormData) => void;
  deleteContact: (id: string) => void;
  editContact: (id: string, contact: ContactFormData) => void;
}

const ContactContext = createContext<ContactContextType | undefined>(undefined);

// prevents hydration error.
function getInitialContacts(): Contact[] {
  return [];
}

export function ContactProvider({
  children,
}: {
  children: React.ReactNode;
}): React.JSX.Element {
  const [contacts, setContacts] = useState<Contact[]>(getInitialContacts);
  const hasLoadedRef = useRef(false);

  useEffect(() => {
    const storedContacts = loadContactsFromStorage();
    if (storedContacts.length > 0) {
      setContacts(storedContacts);
    }
    hasLoadedRef.current = true;
  }, []);

  useEffect(() => {
    if (!hasLoadedRef.current) return;
    saveContactsToStorage(contacts);
  }, [contacts]);

  const addContact = useCallback((contact: ContactFormData): void => {
    const newContact: Contact = {
      ...contact,
      id: generateId(),
    };
    setContacts((prevContacts) => [...prevContacts, newContact]);
  }, []);

  const deleteContact = useCallback((id: string): void => {
    setContacts((prevContacts) =>
      prevContacts.filter((contact) => contact.id !== id)
    );
  }, []);

  const editContact = useCallback(
    (id: string, contact: ContactFormData): void => {
      setContacts((prevContacts) =>
        prevContacts.map((c) => (c.id === id ? { ...contact, id } : c))
      );
    },
    []
  );

  return (
    <ContactContext.Provider
      value={{ contacts, addContact, deleteContact, editContact }}
    >
      {children}
    </ContactContext.Provider>
  );
}

export function useContacts(): ContactContextType {
  const context = useContext(ContactContext);
  if (context === undefined) {
    throw new Error("use inside of ContactProvider");
  }
  return context;
}
