"use client";
import React from "react";
import { House, SquarePlay, Send, Search, CircleUserRound } from "lucide-react";
import { useRouter } from "next/navigation";
import { data } from "./HomePage";

const BottomNavbar = () => {
  const router = useRouter();
  const gavin = data.find((x) => x.id === 1);
  return (
    <>
      <div className="w-full py-3 bg-white flex justify-around fixed bottom-0 items-center text-gray-600">
        <House className="hover:text-black" onClick={() => router.push("/")} />
        <SquarePlay className="hover:text-black" />

        <Send
          className="hover:text-black"
          onClick={() => router.push("/messages")}
        />
        <Search className="hover:text-black" />
        <div
          className="w-8 h-8 rounded-full overflow-hidden cursor-pointer flex items-center justify-center"
          onClick={() => router.push("/profile")}
        >
          <div className="h-8 rounded-full bg-linear-to-tr from-pink-400 via-purple-600 to-yellow-400 p-0.5 ">
            <img
              src={gavin?.profileImage}
              className="w-full h-full rounded-full object-cover "
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default BottomNavbar;
