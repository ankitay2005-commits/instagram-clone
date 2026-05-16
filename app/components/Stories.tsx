import React from "react";
import { data } from "./HomePage";

const Stories = () => {
  return (
    <div className="w-full gap-4 overflow-x-auto flex text-sm p-2 ">
      {data.map((x) => (
        <div key={x.id} className="flex flex-col gap-1">
          <div className="h-20 w-20 rounded-full bg-linear-to-tr from-pink-400 via-purple-600 to-yellow-400  p-0.5">
            <div className="h-full w-full rounded-full border-2 border-white overflow-hidden ">
              <img
                src={x.profileImage}
                className="w-full h-full object-cover "
              />
            </div>
          </div>

          <p className="text-center">{x.name}</p>
        </div>
      ))}
    </div>
  );
};

export default Stories;
