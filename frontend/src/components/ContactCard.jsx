import { Edit3, Mail, Phone, Trash2 } from "lucide-react";
import React from "react";

const ContactCard = ({
  contactDetails,
  showEditContactForm,
  removeContact,
}) => {
  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 border border-gray-200 group hover:transform hover:scale-102">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="w-12 h-12 bg-zinc-800 rounded-full flex items-center justify-center text-white font-bold text-lg mb-3">
              {contactDetails.name.charAt(0).toUpperCase()}
            </div>
            <h3 className="font-semibold text-gray-700 text-lg mb-2 transition-colors">
              {contactDetails.name}
            </h3>
          </div>
          <div className="flex gap-4.5">
            <button onClick={showEditContactForm} className="cursor-pointer">
              <Edit3 className="h-4.5 w-4.5 hover:scale-110 hover:transform transition-all duration-300" />
            </button>
            <button
              onClick={() => removeContact(contactDetails._id)}
              className="cursor-pointer"
            >
              <Trash2 className="h-4.5 w-4.5 hover:scale-110 hover:transform transition-all duration-300" />
            </button>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center text-gray-700 text-sm">
            <Mail className="h-4 w-4 mr-2" />
            <span className="truncate">{contactDetails.email}</span>
          </div>
          <div className="flex items-center text-gray-700 text-sm">
            <Phone className="h-4 w-4 mr-2" />
            <span>{contactDetails.phone}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactCard;
