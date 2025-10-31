"use client";

import React from "react";
import Button from "./shared/Button";

interface HeaderProps {
  onAddClick: () => void;
}

export default function Header({ onAddClick }: HeaderProps): React.JSX.Element {
  return (
    <header className="w-full border-b border-gray-200 bg-white dark:border-gray-800 dark:bg-black">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-gray-50">
          Contacts
        </h1>
        <Button variant="primary" onClick={onAddClick} type="button">
          Add New Contact
        </Button>
      </div>
    </header>
  );
}

