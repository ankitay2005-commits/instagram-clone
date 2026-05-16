import {
  Plus,
  AtSign,
  Menu,
  Lock,
  UserRoundPlus,
  UserRound,
  Grid3X3,
  SquarePlay,
  Repeat,
} from "lucide-react";
import BottomNavbar from "../components/BottomNavbar";
import { data } from "../components/HomePage";

export default function profilePage() {
  const user = data.find((x) => x.id === 1);
  return (
    <>
      <div className="min-h-screen pb-16">
        <div className="flex justify-between w-full p-2">
          <Plus className="hover:text-gray-600 size-8" />
          <div className="flex items-center gap-1">
            <Lock />
            <p>gavincasalegno_</p>
          </div>
          <div className="flex gap-4">
            <AtSign />
            <Menu />
          </div>
        </div>

        <div className="w-full flex gap-5 items-center py-4">
          <div className="flex flex-col p-4 ">
            <div className="h-30 w-30 rounded-full bg-linear-to-tr from-pink-400 via-purple-600 to-yellow-400  p-0.5">
              <img
                src={user?.profileImage}
                alt="profile"
                className="w-full h-full rounded-full object-cover border-2 border-gray-300"
              />
            </div>
            <p className="text-gray-500 text-sm text-center">
              {user?.description}
            </p>
          </div>

          <div className="flex flex-col ">
            <p className="font-bold text-lg">{user?.name}</p>
            <div className="flex gap-8  py-3  text-start">
              <div>
                <p className="font-bold">1</p>
                <p className="text-sm">posts</p>
              </div>
              <div>
                <p className="font-bold">200</p>
                <p className="text-sm">followers</p>
              </div>
              <div>
                <p className="font-bold">130</p>
                <p className="text-sm">following</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex  justify-between  w-full gap-2">
          <button className="bg-gray-800/40 flex-1 rounded-xl px-2">
            <p>Edit Profile</p>
          </button>
          <button className="bg-gray-800/40 flex-1 rounded-xl px-2">
            <p>Discover</p>
          </button>
          <button>
            <UserRoundPlus
              size={30}
              className="bg-gray-800/40 flex-1 tems-center flex justify-center rounded-xl px-2"
            />
          </button>
        </div>
        <div className="flex flex-col ml-6 mt-6">
          <div className="w-24 h-24 rounded-full border-2 border-black flex items-center justify-center">
            <p className="text-3xl">+</p>
          </div>

          <p className="mt-2 items-center ml-8 text-bold">New</p>
        </div>

        <div className="flex justify-around items-center  mt-6 py-3">
          <Grid3X3 />
          <SquarePlay />
          <Repeat />
          <UserRound />
        </div>

        <div className="grid grid-cols-3 ">
          <div className="aspect-square overflow-hidden">
            <img
              src="https://hollywoodlife.com/wp-content/uploads/2025/08/SITP_S3_Static4x5_Character_Jeremiah_1080x1350_f50c67-e1755202292817.jpeg?fit=1005%2C567&resize=1536%2C864"
              className="w-full h-full  object-cover"
            />
          </div>
        </div>
        <BottomNavbar />
      </div>
    </>
  );
}
