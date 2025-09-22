import React, { useContext, useState } from "react";
import Navbar from "./components/Navbar";
import { Search } from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import ContactCard from "./components/ContactCard";
import AddContact from "./components/AddContact";
import EditContact from "./components/EditContact";
import ContactContext from "./context/ContactContext";
import axios from "axios";

const App = () => {
  const { contactList, backendUrl, fetchContacts } = useContext(ContactContext);

  const [searchContact, setSearchContact] = useState("");
  const [showAddContact, setShowAddContact] = useState(false);
  const [showEditContact, setShowEditContact] = useState(false);
  const [editContactData, setEditContactData] = useState(null);

  const filteredContact = contactList.filter((contact) =>
    contact.name.toLowerCase().includes(searchContact.toLowerCase())
  );

  const removeContact = async (cid) => {
    try {
      const res = await axios.delete(
        `${backendUrl}/api/contacts/delete/${cid}`
      );
      if (res.data.success) {
        toast.warning(res.data.message);
        await fetchContacts();
      } else {
        toast.error(res.data.message);
      }
    } catch (err) {
      console.error("Delete failed:", err);
      toast.error("Delete failed");
    }
  };

  const showEditContactForm = (contact) => {
    setEditContactData(contact);
    setShowEditContact(true);
  };

  const updateContact = async (updatedContact) => {
    try {
      const res = await axios.put(
        `${backendUrl}/api/contacts/edit/${updatedContact._id}`,
        {
          name: updatedContact.name,
          email: updatedContact.email,
          phone: updatedContact.phone,
        }
      );

      if (res.data.success) {
        toast.info(res.data.message);
        await fetchContacts();
      } else {
        toast.error(res.data.message);
      }
    } catch (err) {
      console.error("Update failed:", err);
      toast.error("Update failed");
    }

    setShowEditContact(false);
    setEditContactData(null);
  };

  return (
    <div className="bg-gradient-to-br from-amber-50 via-sky-50 to-sky-100 min-h-screen pb-10">
      <ToastContainer position="top-right" />
      <Navbar setShowAddContact={setShowAddContact} />

      {showAddContact && <AddContact setShowAddContact={setShowAddContact} />}
      {showEditContact && (
        <EditContact
          setShowEditContact={setShowEditContact}
          contactData={editContactData}
          updateContact={updateContact}
        />
      )}

      <div className="px-4 sm:px-12 lg:px-24 xl:px-40 w-full mt-6 md:mt-10 lg:mt-12 flex flex-col gap-4 md:flex-row md:justify-between">
        <div className="flex items-end gap-3 md:gap-5">
          <h1 className="text-[22px] md:text-4xl font-medium leading-none">
            All Contacts
          </h1>

          <p className="text-xs lg:text-sm font-medium rounded-full bg-gray-200 p-1 px-2 md:px-4">
            {filteredContact.length} contacts
          </p>
        </div>

        <div className="flex items-center gap-3 lg:gap-4 lg:px-4 bg-white drop-shadow-sm py-2 px-3 rounded-sm max-w-sm lg:max-w-lg lg:w-md lg:py-2.5">
          <Search className="h-5.5 w-5.5" />
          <input
            onChange={(e) => setSearchContact(e.target.value)}
            value={searchContact}
            className="text-base lg:text-lg border-none outline-none bg-transparent drop-shadow-none flex-1"
            placeholder="Search Contacts"
            type="search"
          />
        </div>
      </div>

      <div className="px-4 sm:px-12 lg:px-24 xl:px-40 w-full mt-6 md:mt-10 lg:mt-12 grid gri-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 lg:gap-6">
        {filteredContact.map((contactDetails) => (
          <ContactCard
            removeContact={removeContact}
            showEditContactForm={() => showEditContactForm(contactDetails)}
            key={contactDetails._id}
            contactDetails={contactDetails}
          />
        ))}
      </div>
    </div>
  );
};

export default App;
