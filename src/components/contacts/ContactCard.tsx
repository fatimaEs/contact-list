"use client";

import React from "react";
import { Contact } from "../../types/contact";
import Button from "../shared/Button";

interface ContactCardProps {
  contact: Contact;
  onEdit: (contact: Contact) => void;
  onDelete: (id: string) => void;
}

export default function ContactCard({
  contact,
  onEdit,
  onDelete,
}: ContactCardProps): React.JSX.Element {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-gray-700 dark:bg-gray-800">
      <div className="mb-4">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50">
          {contact.name} {contact.lastName}
        </h3>
      </div>
      <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
        <p className="flex items-center gap-2">
          <span className="font-medium">Phone:</span>
          <span>{contact.phone}</span>
        </p>
        <p className="flex items-center gap-2">
          <span className="font-medium">Email:</span>
          <span>{contact.emailAddress}</span>
        </p>
      </div>
      <div className="mt-4 flex gap-2">
        <Button
          variant="primary"
          onClick={() => onEdit(contact)}
          type="button"
        >
          Edit
        </Button>
        <Button
          variant="danger"
          onClick={() => onDelete(contact.id)}
          type="button"
        >
          Delete
        </Button>
      </div>
    </div>
  );
}

