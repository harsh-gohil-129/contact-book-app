import axios from "axios";
import { createContext, useEffect, useState, useCallback } from "react";
import { toast } from "react-toastify";

const ContactContext = createContext();

export const ContactProvider = ({ children }) => {
  const [contactList, setContactList] = useState([]);
  const backendUrl = import.meta.env.VITE_BACKEND_API_URL;

  const addNewContact = async ({ name, email, mobile }) => {
    try {
      const res = await axios.post(`${backendUrl}/api/contacts/add`, {
        name,
        email,
        phone: mobile,
      });

      if (res.data.success) {
        toast.success(res.data.message);
        await fetchContacts();
      } else {
        toast.error(res.data.message);
      }
      return res.data;
    } catch (err) {
      console.error("Add contact failed:", err);
      toast.error("Add contact failed");
      return { success: false, message: "Add contact failed" };
    }
  };

  const fetchContacts = useCallback(async () => {
    if (!backendUrl) {
      console.warn("VITE_BACKEND_API_URL is not defined");
      setContactList([]);
      return;
    }
    try {
      const res = await axios.get(`${backendUrl}/api/contacts`);
      setContactList(res.data.contactList || []);
    } catch (err) {
      console.error("Failed to fetch contacts:", err);
    }
  }, [backendUrl]);

  useEffect(() => {
    fetchContacts();
  }, [fetchContacts]);

  const value = {
    contactList,
    setContactList,
    addNewContact,
    backendUrl,
    fetchContacts,
  };

  return (
    <ContactContext.Provider value={value}>{children}</ContactContext.Provider>
  );
};

export default ContactContext;
