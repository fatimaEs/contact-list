"use client";

import React, { useState } from "react";
import Header from "../Header";
import ContactList from "../contacts";
import AddEditContactModal from "../contacts/AddEditContactModal";

export default function Home(): React.JSX.Element {
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);

  const handleAddClick = (): void => {
    setIsAddModalOpen(true);
  };

  const handleCloseModal = (): void => {
    setIsAddModalOpen(false);
  };

  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 font-sans dark:bg-black">
      <Header onAddClick={handleAddClick} />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <ContactList />
      </main>
      {isAddModalOpen && (
        <AddEditContactModal
          isOpen={isAddModalOpen}
          onClose={handleCloseModal}
          mode="add"
        />
      )}
    </div>
  );
}
