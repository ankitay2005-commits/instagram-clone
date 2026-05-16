import BottomNavbar from "../components/BottomNavbar";
import Stories from "../components/Stories";
import { data } from "../components/HomePage";
import { Camera, Search, SquarePen, ChevronDown } from "lucide-react";
import Navbar from "../components/Navbar";
export default function MessagesPage() {
  const user = data.find((x) => x.id === 1);
  return (
    <>
      <div className="flex justify-center text-bold text-lg p-4 relative ">
        <p>gavinca_</p>
        <ChevronDown />

        <SquarePen className="absolute right-4" />
      </div>

      <div className="w-full px-3">
        <div className="flex items-center gap-2 bg-gray-200 rounded-full px-4 py-2">
          <Search className="w-5 h-5 text-gray-600" />
          <input
            placeholder="Search"
            className="bg-transparent w-full outline-none text-sm"
          />
        </div>
      </div>
      <div className="min-h-screen pb-16">
        <div className="flex flex-col p-2 pt-8">
          <div className="h-16 w-16 rounded-full bg-linear-to-tr from-pink-400 via-purple-600 to-yellow-400  p-0.5">
            <img
              src={user?.profileImage}
              alt="profile"
              className="w-full h-full rounded-full object-cover border-2 border-gray-300"
            />
          </div>
          <p className="text-sm">Your note</p>
        </div>
        <div className="text-bold p-2 flex justify-between">
          <p>Messages</p>
          <p>Requests</p>
        </div>
        <div className="flex flex-col gap-6 p-4">
          {data.map((x) => (
            <div key={x.id} className="flex items-center gap-1 ">
              <div className="w-14 h-14 rounded-full overflow-hidden shrink-0 bg-linear-to-tr from-pink-400 via-purple-600 to-yellow-400  p-0.5">
                <img
                  src={x.profileImage}
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
              <div className="flex flex-col w-full  h-12 p-1">
                <p className="font-semibold text-lg -mt-1">{x.name}</p>
                <p className="-mt-2">heyyyy</p>
              </div>
              <Camera className="justify-end mr-2 size-8 " />
            </div>
          ))}
        </div>
      </div>
      <BottomNavbar />
    </>
  );
}
