import React, { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { X } from "lucide-react";

// Accept contactData and updateContact props
const EditContact = ({ setShowEditContact, contactData, updateContact }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");

  useEffect(() => {
    if (contactData) {
      setName(contactData.name || "");
      setEmail(contactData.email || "");
      setMobile(contactData.phone || "");
    }
  }, [contactData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !mobile) return;
    updateContact({
      ...contactData,
      name,
      email,
      phone: mobile,
    });
  };

  return (
    <div className="flex overflow-y-hidden items-center justify-center fixed z-10 top-0 bottom-0 left-0 right-0 bg-black/50">
      <form
        className="relative bg-white p-5 py-7 rounded-md w-4/5 max-w-[400px]"
        onSubmit={handleSubmit}
      >
        <h1 className="text-lg md:text-lg lg:text-xl font-semibold">
          Edit Contact
        </h1>
        <X
          onClick={() => setShowEditContact(false)}
          className="absolute top-5 right-5 cursor-pointer"
        />
        <hr className="border-zinc-900 mt-2" />
        <label
          htmlFor="name"
          className="block text-sm/6 font-medium text-zinc-900 mt-5"
        >
          Full Name
        </label>
        <div className="mt-1">
          <input
            required
            id="name"
            type="text"
            placeholder="Enter Name"
            className="block w-full border-2 outline-none border-gray-500 border-solid rounded-md px-3 py-1.5 text-base text-zinc-800 placeholder:text-gray-500 sm:text-sm/6"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <label
          htmlFor="email"
          className="block text-sm/6 font-medium text-zinc-900 mt-5"
        >
          Email id
        </label>
        <div className="mt-1">
          <input
            required
            id="email"
            type="email"
            placeholder="Enter Email"
            className="block w-full border-2 outline-none border-gray-500 border-solid rounded-md px-3 py-1.5 text-base text-zinc-800 placeholder:text-gray-500 sm:text-sm/6"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <label
          htmlFor="mobileNo"
          className="block text-sm/6 font-medium text-zinc-900 mt-5"
        >
          Mobile No.
        </label>
        <div className="mt-1">
          <input
            required
            id="mobileNo"
            type="number"
            placeholder="Enter Mobile Number"
            className="block w-full border-2 outline-none border-gray-500 border-solid rounded-md px-3 py-1.5 text-base text-zinc-800 placeholder:text-gray-500 sm:text-sm/6"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
          />
        </div>
        <div className="mt-3 text-right">
          <Button
            type="reset"
            variant="outline"
            className="cursor-pointer mr-4 border-zinc-700"
            onClick={() => {
              setName("");
              setEmail("");
              setMobile("");
            }}
          >
            Reset
          </Button>
          <Button type="submit" className="cursor-pointer">
            Done
          </Button>
        </div>
      </form>
    </div>
  );
};

export default EditContact;
