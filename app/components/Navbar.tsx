import React from "react";
import { Plus, Heart } from "lucide-react";

const Navbar = () => {
  return (
    <div className="w-full bg-white flex justify-between items-center p-4">
      <Plus className="hover:text-gray-600 size-8" />

      <div className="text-2xl italic font-bold">Instagram</div>

      <Heart className="hover:text-gray-600 size-8" />
    </div>
  );
};

export default Navbar;
