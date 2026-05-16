import React from "react";
import { Mail, Star, BadgeCheck, Bookmark } from "lucide-react";
export default function Home() {
  return (
    <>
      <div className="flex  items-center h-screen justify-center bg-gray-400">
        <div className="flex flex-col gap-1 w-75 h-110 p-4 rounded-4xl bg-white">
          <div className="w-full h-65  rounded-3xl relative overflow-hidden">
            <img
              src="https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRXTO6A63IaQ3-0WbFHldH9ac9Nr7m0j23vS1UsoZRMtjDMb_BD"
              className="w-full h-full object-cover "
            />
            <Bookmark className="absolute z-10 rounded-full bg-gray-500/60 h-8 w-8 p-2 top-3 right-3 text-white" />
          </div>

          <div className="w-full h-18 p-1 flex flex-col gap-1 text-black">
            <div className="flex items center gap-1">
              <p className="font-bold">Natasha Romanoff</p>
              <BadgeCheck className=" text-white fill-blue-700" />
            </div>
            <p className="text-gray-500 text-xs">
              I'm a Brand Designer who focuses on clarity & emotional
              connection.
            </p>
          </div>

          <div className="flex justify-between bg-white gap-4 p-1 items-center">
            <div className="  items-center w-17 h-14 px-1 py-1 bg-white">
              <div className="flex  justify-center text-black">
                <Star className="text-white text-sm -mt-1 fill-amber-300" />
                <p className="font-bold text-sm">4.8</p>
              </div>
              <p className="text-center text-sm text-gray-500">Rating</p>
            </div>
            <div className="flex flex-col h-8 w-px  bg-gray-300" />

            <div className="w-17 h-14 px-1 py-1 bg-white">
              <p className=" text-black text-center font-bold text-sm">$45k+</p>
              <p className="text-sm text-gray-500 text-center">Earned</p>
            </div>
            <div className="flex flex-col h-8 w-px  bg-gray-300" />

            <div className="w-17 h-14 px-1 py-1 text-center bg-white">
              <p className="text-black font-bold text-sm">$50/hr</p>
              <p className="text-sm text-gray-500">Rate</p>
            </div>
          </div>

          <div className=" flex items-center py-2 w-full justify-center rounded-3xl bg-gray-950 text-white gap-1 text-xs">
            <Mail className="text-white   " />
            <span>Get In Touch</span>
          </div>
        </div>
      </div>
    </>
  );
}
