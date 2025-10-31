"use client";

import React, { useState, useEffect } from "react";
import { useContacts } from "../../store/ContactContext";
import { Contact, ContactFormData } from "../../types/contact";
import { isValidEmail } from "../../utils/emailValidation";
import Input from "../shared/Input";
import Button from "../shared/Button";

interface AddEditContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: "add" | "edit";
  contact?: Contact;
}

export default function AddEditContactModal({
  isOpen,
  onClose,
  mode,
  contact,
}: AddEditContactModalProps): React.JSX.Element | null {
  const { addContact, editContact } = useContacts();
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    lastName: "",
    phone: "",
    emailAddress: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});

  useEffect(() => {
    if (mode === "edit" && contact) {
      setFormData({
        name: contact.name,
        lastName: contact.lastName,
        phone: contact.phone,
        emailAddress: contact.emailAddress,
      });
    } else {
      setFormData({
        name: "",
        lastName: "",
        phone: "",
        emailAddress: "",
      });
    }
    setErrors({});
  }, [mode, contact, isOpen]);

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof ContactFormData, string>> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone is required";
    }

    if (!formData.emailAddress.trim()) {
      newErrors.emailAddress = "Email address is required";
    } else if (!isValidEmail(formData.emailAddress)) {
      newErrors.emailAddress = "Please enter a valid email address";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (validateForm()) {
      if (mode === "add") {
        addContact(formData);
      } else if (mode === "edit" && contact) {
        editContact(contact.id, formData);
      }
      onClose();
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl dark:bg-gray-800">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-50">
            {mode === "add" ? "Add New Contact" : "Edit Contact"}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 transition-colors hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            type="button"
            aria-label="Close"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            type="text"
            id="name"
            name="name"
            label="Name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter first name"
            error={errors.name}
          />

          <Input
            type="text"
            id="lastName"
            name="lastName"
            label="Last Name"
            value={formData.lastName}
            onChange={handleChange}
            placeholder="Enter last name"
            error={errors.lastName}
          />

          <Input
            type="tel"
            id="phone"
            name="phone"
            label="Phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter phone number"
            error={errors.phone}
          />

          <Input
            type="email"
            id="emailAddress"
            name="emailAddress"
            label="Email Address"
            value={formData.emailAddress}
            onChange={handleChange}
            placeholder="Enter email address"
            error={errors.emailAddress}
          />

          <div className="flex gap-3 pt-4">
            <Button type="button" variant="secondary" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              {mode === "add" ? "Add Contact" : "Save Changes"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

