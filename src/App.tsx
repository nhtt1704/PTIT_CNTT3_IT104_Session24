import { useState } from "react";
import Header from "./components/Header";
import ContactForm from "./components/Form";
import MainContent from "./components/MainContent";
import "./App.scss";

interface Contact {
  id: number;
  name: string;
  phone: string;
}

function App() {
  const [contacts, setContacts] = useState<Contact[]>([
    { id: 1, name: "Nguyễn Văn A", phone: "0912345678" },
    { id: 2, name: "Trần Thị B", phone: "0987654321" },
    { id: 3, name: "Lê Văn C", phone: "0901234567" },
  ]);
  const [editingContact, setEditingContact] = useState<Contact | null>(null);

  return (
    <div className="app-container">
      <Header />
      <ContactForm
        contacts={contacts}
        setContacts={setContacts}
        editingContact={editingContact}
        setEditingContact={setEditingContact}
      />
      <MainContent
        contacts={contacts}
        setContacts={setContacts}
        setEditingContact={setEditingContact}
      />
    </div>
  );
}

export default App;
