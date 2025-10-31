export interface Contact {
  id: string;
  name: string;
  lastName: string;
  phone: string;
  emailAddress: string;
}

// export const mockContacts: Contact[] = [
//   {
//     id: "1",
//     name: "John",
//     lastName: "Doe",
//     phone: "+1 234 567 8900",
//     emailAddress: "john.doe@example.com",
//   },
//   {
//     id: "2",
//     name: "Jane",
//     lastName: "Smith",
//     phone: "+1 234 567 8901",
//     emailAddress: "jane.smith@example.com",
//   },
//   {
//     id: "3",
//     name: "Michael",
//     lastName: "Johnson",
//     phone: "+1 234 567 8902",
//     emailAddress: "michael.johnson@example.com",
//   },
//   {
//     id: "4",
//     name: "Emily",
//     lastName: "Williams",
//     phone: "+1 234 567 8903",
//     emailAddress: "emily.williams@example.com",
//   },
//   {
//     id: "5",
//     name: "David",
//     lastName: "Brown",
//     phone: "+1 234 567 8904",
//     emailAddress: "david.brown@example.com",
//   },
// ];

export type ContactFormData = Omit<Contact, "id">;

