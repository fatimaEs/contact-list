"use client";

import React from "react";
import { useContacts } from "../../store/ContactContext";
import { Contact } from "../../types/contact";
import AddEditContactModal from "./AddEditContactModal";
import ContactCard from "./ContactCard";

export default function ContactList(): React.JSX.Element {
  const { contacts, deleteContact } = useContacts();
  const [editingContact, setEditingContact] = React.useState<Contact | null>(null);

  const handleEdit = (contact: Contact): void => {
    setEditingContact(contact);
  };

  const handleDelete = (id: string): void => {
    if (confirm("Are you sure to delete this contact?")) {
      deleteContact(id);
    }
  };

  if (contacts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <p className="text-lg text-gray-500 dark:text-gray-400">
          Click "Add New Contact" to create first contact!
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {contacts.map((contact) => (
          <ContactCard
            key={contact.id}
            contact={contact}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </div>
      {editingContact && (
        <AddEditContactModal
          contact={editingContact}
          isOpen={true}
          onClose={() => setEditingContact(null)}
          mode="edit"
        />
      )}
    </>
  );
}

