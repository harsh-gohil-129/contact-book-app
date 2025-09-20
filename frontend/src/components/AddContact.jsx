import React, { useContext, useState } from "react";
import { Button } from "./ui/button";
import { X } from "lucide-react";
import ContactContext from "@/context/ContactContext";

const AddContact = ({ setShowAddContact }) => {
  const { addNewContact } = useContext(ContactContext);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");

  const onClickAddNewContact = (e) => {
    e.preventDefault();
    setShowAddContact(false);

    addNewContact({
      name,
      email,
      mobile,
    });

    setName("");
    setEmail("");
    setMobile("");
  };

  return (
    <div className="flex overflow-y-hidden items-center justify-center fixed z-10 top-0 bottom-0 left-0 right-0 bg-black/50">
      <form
        onSubmit={onClickAddNewContact}
        className="relative bg-white p-5 py-7 rounded-md w-4/5 max-w-[400px]"
      >
        <h1 className="text-lg md:text-lg lg:text-xl font-semibold">
          Add New Contact
        </h1>

        <X
          onClick={() => setShowAddContact(false)}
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
            value={name}
            onChange={(e) => setName(e.target.value)}
            id="name"
            type="text"
            placeholder="Enter Name"
            className="block w-full border-2 outline-none border-gray-500 border-solid rounded-md px-3 py-1.5 text-base text-zinc-800 placeholder:text-gray-500 sm:text-sm/6"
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
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            id="email"
            type="email"
            placeholder="Enter Email"
            className="block w-full border-2 outline-none border-gray-500 border-solid rounded-md px-3 py-1.5 text-base text-zinc-800 placeholder:text-gray-500 sm:text-sm/6"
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
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            id="mobileNo"
            type="tel"
            inputMode="numeric"
            pattern="\d{10}"
            maxLength={10}
            placeholder="Enter Mobile Number"
            className="block w-full border-2 outline-none border-gray-500 border-solid rounded-md px-3 py-1.5 text-base text-zinc-800 placeholder:text-gray-500 sm:text-sm/6"
          />
        </div>

        <div className="mt-3 text-right">
          <Button
            type="reset"
            variant="outline"
            className="cursor-pointer mr-4 border-zinc-700"
          >
            Reset
          </Button>

          <Button type="submit" className="cursor-pointer">
            Add
          </Button>
        </div>
      </form>
    </div>
  );
};

export default AddContact;
