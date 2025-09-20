import axios from "axios";
import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";

const ContactContext = createContext();

export const ContactProvider = ({ children }) => {
  const [contactList, setContactList] = useState([]);
  const backendUrl = import.meta.env.VITE_BACKEND_API_URL;

  const addNewContact = async ({ name, email, mobile }) => {
    const res = await axios.post(`${backendUrl}/api/contacts/add`, {
      name,
      email,
      phone: mobile,
    });

    if (res.data.success) {
      toast.success(res.data.message);
    } else {
      toast.error(res.data.message);
    }

    console.log(res);
  };

  useEffect(() => {
    if (!backendUrl) {
      console.warn("VITE_BACKEND_API_URL is not defined");
      return;
    }
    const fetchContacts = async () => {
      try {
        const res = await axios.get(`${backendUrl}/api/contacts`);
        setContactList(res.data.contactList);
      } catch (err) {
        console.error("Failed to fetch contacts:", err);
      }
    };

    fetchContacts();
  }, [contactList]);

  const value = {
    contactList,
    setContactList,
    addNewContact,
    backendUrl,
  };

  return (
    <ContactContext.Provider value={value}>{children}</ContactContext.Provider>
  );
};

export default ContactContext;
