import React from "react";
import { Plus, User } from "lucide-react";
import { Button } from "./ui/button";

const Navbar = ({ setShowAddContact }) => {
  return (
    <div className="py-5 px-4 sm:px-12 lg:px-24 xl:px-40 w-full drop-shadow-sm bg-white flex items-center justify-between gap-2">
      <div className="flex items-center justify-center gap-3">
        <div className="w-8 h-8 lg:w-9 lg:h-9 p-2 bg-zinc-800 rounded flex items-center justify-center">
          <User className="text-white" strokeWidth={2.5} />
        </div>
        <h1 className="text-lg font-semibold lg:text-2xl leading-5">
          Contact Book
        </h1>
      </div>

      <Button
        onClick={() => setShowAddContact(true)}
        className="hover:scale-103 hover:transform cursor-pointer"
      >
        <Plus strokeWidth={3} />
        Add Contacts
      </Button>
    </div>
  );
};

export default Navbar;
